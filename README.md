# Web Portofolio (Next.js)

## Menjalankan
1. `npm install`
2. Salin `.env.local.example` menjadi `.env.local`, isi `ADMIN_PASSWORD` dan `AUTH_SECRET`
3. `npm run dev` lalu buka http://localhost:3000
4. Halaman admin: http://localhost:3000/admin

Data tersimpan di `data/portfolio.json`, file unggahan di `data/uploads/`.
Untuk produksi: `npm run build && npm start` di VPS / server yang disk-nya bisa ditulis.
(Vercel tidak cocok karena disknya read-only; gunakan database + storage jika ingin ke sana.)
