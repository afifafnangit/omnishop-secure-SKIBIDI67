
// FLAW 6: SECURE CSRF PROTECTION

const router = require('express').Router();
const crypto = require('crypto');
const db = require('../db');
const auth = require('../auth');

// Generate and return a CSRF token for the authenticated session
router.get('/merchant/settings/bank-account', auth, (req, res) => {
  if (!req.session.csrfToken) {
    req.session.csrfToken = crypto.randomBytes(32).toString('hex');
  }

  const account = db.prepare(
    'SELECT bank FROM users WHERE id=?'
  ).get(req.session.userId);

  res.json({
    bank: account.bank,
    csrfToken: req.session.csrfToken
  });
});

// Update payout bank account only if the CSRF token is valid
router.post('/merchant/settings/bank-account', auth, (req, res) => {
  const sessionToken = req.session.csrfToken;
  const submittedToken = req.body.csrfToken;

  if (
    typeof sessionToken !== 'string' ||
    typeof submittedToken !== 'string'
  ) {
    return res.status(403).send('Invalid or missing CSRF token');
  }

  const sessionBuffer = Buffer.from(sessionToken);
  const submittedBuffer = Buffer.from(submittedToken);

  if (
    sessionBuffer.length !== submittedBuffer.length ||
    !crypto.timingSafeEqual(sessionBuffer, submittedBuffer)
  ) {
    return res.status(403).send('Invalid or missing CSRF token');
  }

  if (typeof req.body.bank !== 'string' || !req.body.bank.trim()) {
    return res.status(400).send('Invalid bank account value');
  }

  db.prepare(
    'UPDATE users SET bank=? WHERE id=?'
  ).run(req.body.bank.trim(), req.session.userId);

  res.send('Akaun payout dikemas kini');
});

module.exports = router;
