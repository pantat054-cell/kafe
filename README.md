# Kafe POS - versi Vercel + Supabase

## 1. Supabase (database)
1. Daftar di supabase.com -> New project. Catat **Database Password** (hindari karakter aneh seperti @ : / # ?).
   Pilih region **Southeast Asia (Singapore)**.
2. Menu **SQL Editor -> New query**, tempel seluruh isi `database/schema.sql`, klik **Run**.
3. Klik tombol **Connect** di bagian atas -> pilih **Transaction pooler** (port 6543) -> salin connection string,
   ganti `[YOUR-PASSWORD]` dengan password database Anda. Itulah nilai `DATABASE_URL`.

## 2. Coba di komputer sendiri (opsional)
Salin `.env.example` menjadi `.env`, isi `DATABASE_URL`, lalu: `npm install` dan `npm start` -> http://localhost:3000

## 3. GitHub
Buat repository baru, unggah semua isi folder ini (file `.env` tidak ikut karena ada di `.gitignore`).

## 4. Vercel
1. vercel.com -> Add New -> Project -> pilih repository tadi -> Import.
2. Pada **Environment Variables** isi:
   - `DATABASE_URL` = connection string dari Supabase
   - `APP_SECRET`   = teks acak panjang (bebas, rahasia)
   - `ENABLE_DEMO_QRIS` = `1` (hanya untuk demo; hapus/ubah jika dipakai sungguhan)
3. Klik **Deploy**. Alamatnya misalnya https://kafeku.vercel.app
4. (Disarankan) Settings -> Functions -> Function Region: **Singapore (sin1)** agar dekat dengan database.

## 5. QR meja
Buka https://ALAMAT-ANDA.vercel.app/qr.html -> cetak. Login staf: admin/admin123, kasir/kasir123, barista/barista123
(**segera ganti password** lewat menu Admin).
