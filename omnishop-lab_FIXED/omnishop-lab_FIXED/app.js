// AMARAN: sengaja VULNERABLE. Untuk lab di localhost sahaja. Jangan deploy.
const express = require('express');
const session = require('express-session');
const path = require('path');
const db = require('./db');

const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.json());


app.use(session({
  secret: 'lab-secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: false
  }
}));


app.use(express.static(path.join(__dirname, 'public')));

app.post('/login', (req, res) => {
  const user = db.prepare('SELECT id FROM users WHERE username=? AND password=?')
    .get(String(req.body.username), String(req.body.password));
  if (!user) return res.status(401).send('Login gagal');
  req.session.userId = user.id;
  res.redirect('/');
});

app.use(require('./routes/flaw2-idor'));
app.use(require('./routes/flaw3-upload'));
app.use(require('./routes/flaw4-cors'));
app.use(require('./routes/flaw5-sqli'));
app.use(require('./routes/flaw6-csrf'));

app.listen(3000, '127.0.0.1', () => console.log('OmniShop lab: http://localhost:3000'));
