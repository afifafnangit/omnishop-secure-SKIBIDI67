// FLAW 5 (FIXED): SQL Injection pada ORDER BY diselesaikan menggunakan Strict Allowlist
const router = require('express').Router();
const db = require('../db');

// Senarai kolum dan arah susunan yang dibenarkan sahaja
const ALLOWED_SORTS = {
  id: 'id ASC',
  name: 'name ASC',
  name_desc: 'name DESC',
  price: 'price ASC',
  price_desc: 'price DESC'
};

router.get('/catalog/filter', (req, res) => {
  const sortKey = String(req.query.sort || 'id').toLowerCase();

  // Tolak sebarang input yang tiada dalam allowlist
  if (!Object.prototype.hasOwnProperty.call(ALLOWED_SORTS, sortKey)) {
    return res.status(400).json({
      error: 'Parameter sort tidak sah. Pilihan dibenarkan: id, name, name_desc, price, price_desc'
    });
  }

  const safeOrderBy = ALLOWED_SORTS[sortKey];

  try {
    const products = db.prepare(`SELECT * FROM products ORDER BY ${safeOrderBy}`).all();
    res.json(products);
  } catch {
    res.status(500).json({ error: 'Query gagal' });
  }
});

module.exports = router;