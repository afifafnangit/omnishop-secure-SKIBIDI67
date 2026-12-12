// FLAW 2: IDOR pada invois (Mitigated with server-side ownership check)
const router = require('express').Router();
const PDFDocument = require('pdfkit');
const db = require('../db');
const auth = require('../auth');

router.get('/api/orders/:order_id/pdf', auth, (req, res) => {
  const orderId = Number(req.params.order_id);
  if (!Number.isInteger(orderId) || orderId <= 0) {
    return res.status(400).send('Invalid order ID');
  }

  const currentUserId = req.session?.userId;
  if (!currentUserId) {
    return res.sendStatus(401);
  }

  const order = db.prepare('SELECT * FROM orders WHERE id=?').get(orderId);
  if (!order) {
    return res.sendStatus(404);
  }

  // FIX: Enforce server-side object ownership check (Complete Mediation)
  if (Number(order.user_id) !== Number(currentUserId)) {
    return res.sendStatus(403);
  }

  const doc = new PDFDocument();
  res.type('pdf');
  doc.pipe(res);
  doc.text(`Invois #${order.id}\nPelanggan ID: ${order.user_id}\nItem: ${order.item}\nJumlah: RM${order.total}`);
  doc.end();
});

module.exports = router;