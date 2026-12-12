// FLAW 4: SECURE CORS CONFIGURATION 
 
const router = require('express').Router(); 
const auth = require('../auth'); 
 
// Define trusted origins 
const allowedOrigins = new Set([ 
  'http://localhost:3000' 
]); 
 
// Secure CORS middleware 
router.use('/api/merchant', (req, res, next) => { 
 
  const origin = req.headers.origin; 
 
  // Allow only trusted origins 
  if (origin && allowedOrigins.has(origin)) { 
 
    res.setHeader('Access-Control-Allow-Origin', origin); 
    res.setHeader('Access-Control-Allow-Credentials', 'true'); 
 
    res.setHeader( 
      'Access-Control-Allow-Methods', 
      'GET, POST, OPTIONS' 
    ); 
 
    res.setHeader( 
      'Access-Control-Allow-Headers', 
      'Content-Type, X-CSRF-Token' 
    ); 
 
    res.vary('Origin'); 
  } 
 
  // Handle preflight requests 
  if (req.method === 'OPTIONS') { 
 
    if (!origin || !allowedOrigins.has(origin)) { 
      return res.sendStatus(403); 
    } 
 
    return res.sendStatus(204); 
  } 
 
  next(); 
}); 
 
// Merchant sales API 
router.get('/api/merchant/sales', auth, (req, res) => { 
 
  res.json({ 
    totalSales: 15820.5, 
    apiToken: 'DUMMY-TOKEN-123' 
  }); 
 
}); 
 
module.exports = router; 