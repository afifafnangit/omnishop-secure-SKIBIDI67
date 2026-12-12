// Data olok-olok, disimpan dalam memori (reset setiap kali restart)
const { DatabaseSync } = require('node:sqlite');
const db = new DatabaseSync(':memory:');
db.exec(`
CREATE TABLE users(id INTEGER PRIMARY KEY, username TEXT, password TEXT, bank TEXT);
CREATE TABLE products(id INTEGER PRIMARY KEY, name TEXT, price REAL);
CREATE TABLE orders(id INTEGER PRIMARY KEY, user_id INTEGER, item TEXT, total REAL);
INSERT INTO users VALUES (1,'ali','ali123',''),(2,'siti','siti123',''),(3,'merchant1','merchant123','MAYBANK-111122223333');
INSERT INTO products VALUES (1,'Keyboard',120),(2,'Mouse',45),(3,'Monitor',650);
INSERT INTO orders VALUES (5001,1,'Keyboard',120),(5002,2,'Monitor',650);
`);
module.exports = db;
