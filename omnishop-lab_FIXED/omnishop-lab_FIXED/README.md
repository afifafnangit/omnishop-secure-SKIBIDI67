# OmniShop Lab (SENGAJA VULNERABLE)
Untuk localhost sahaja. Guna data olok-olok. Jangan deploy ke internet.

## Cara run (Node.js 22.13 atau lebih baru)
    npm install
    npm start
Buka http://localhost:3000

Akaun: ali/ali123, siti/siti123, merchant1/merchant123

## Pembahagian
| Flaw | Fail | Ahli |
|---|---|---|
| 1 DOM XSS | public/storefront/product.html | Sadiq |
| 2 IDOR | routes/flaw2-idor.js | Syamim |
| 3 Upload | routes/flaw3-upload.js | Afif |
| 4 CORS | routes/flaw4-cors.js | Fazlan |
| 5 SQLi | routes/flaw5-sqli.js | Sadiq |
| 6 CSRF | routes/flaw6-csrf.js (+ cookie dalam app.js) | Sadiq |

## Semak flaw wujud (sebelum dan selepas baiki)
1. Letak `<b>ujian</b>` selepas #comment= : teks jadi bold.
2. Login ali, buka /api/orders/5002/pdf : nampak invois siti.
3. Upload fail .txt (pilih "All files") : diterima dan boleh dibuka.
4. `curl -i -H "Origin: http://contoh.test" http://localhost:3000/api/merchant/sales` : Origin dipantulkan.
5. /catalog/filter?sort=price DESC : input jadi sebahagian SQL.
6. Borang payout berjaya tanpa sebarang token.
