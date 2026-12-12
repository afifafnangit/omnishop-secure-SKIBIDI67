// FLAW 3: Muat naik avatar (FIXED)
const router = require('express').Router();
const multer = require('multer');
const path   = require('path');
const crypto = require('crypto');
const auth   = require('../auth');

// Allowlist jenis gambar yang dibenarkan
const ALLOWED_MIME_TYPES = {
    'image/jpeg': '.jpg',
    'image/png':  '.png',
    'image/webp': '.webp'
};

// 1. Jana nama fail rawak untuk elak Path Traversal & overwrite
const storage = multer.diskStorage({
    destination: path.join(__dirname, '../public/uploads/avatars'),
    filename: (req, file, cb) => {
        const ext = ALLOWED_MIME_TYPES[file.mimetype];
        const safeName = crypto.randomBytes(16).toString('hex') + ext;
        cb(null, safeName);
    }
});

// 2. Semakan ketat jenis fail (extension & MIME type)
const fileFilter = (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const validExt  = ['.jpg', '.jpeg', '.png', '.webp'].includes(ext);
    const validMime = Boolean(ALLOWED_MIME_TYPES[file.mimetype]);

    if (validExt && validMime) {
        cb(null, true);
    } else {
        cb(new Error('Format fail tidak sah. Hanya JPG, PNG & WEBP.'), false);
    }
};

// 3. Had saiz fail maksimum 2MB
const upload = multer({
    storage:    storage,
    fileFilter: fileFilter,
    limits:     { fileSize: 2 * 1024 * 1024 }
}).single('avatar');

// 4. Endpoint muat naik dengan pengendalian ralat selamat
router.post('/merchant/avatar/upload', auth, (req, res) => {
    upload(req, res, (err) => {
        if (err instanceof multer.MulterError) {
            return res.status(400).json({ error: err.message });
        }
        if (err) {
            return res.status(400).json({ error: err.message });
        }
        if (!req.file) {
            return res.status(400).send('Tiada fail dimuat naik');
        }

        const safeUrl = '/uploads/avatars/' + encodeURIComponent(req.file.filename);
        res.json({ url: safeUrl });
    });
});

module.exports = router;