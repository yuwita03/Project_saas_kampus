# 🍞 Toko Roti - Bakery E-Commerce App

Aplikasi e-commerce toko roti dengan sistem role admin & user. Backend menggunakan NestJS + Prisma (MariaDB), frontend menggunakan React + Vite + Tailwind.

## 🛠️ Tech Stack

**Backend (`be/`)**
- NestJS 11
- Prisma ORM 7 (adapter MariaDB)
- MySQL / MariaDB
- Zod (validasi)
- Bcrypt (hashing password)
- Winston (logging)

**Frontend (`bakery-app/`)**
- React 19 + Vite 8
- React Router 7
- Tailwind CSS 4
- Axios
- jsPDF

## 📋 Prerequisites

Pastikan sudah terinstall di komputer kamu:
- [Node.js](https://nodejs.org/) v18+
- MySQL atau MariaDB (berjalan di `localhost:3306`)
- npm

## 📁 Struktur Repo

```
.
├── be/            # Backend (NestJS)
└── bakery-app/    # Frontend (React + Vite)
```

## ⚙️ Setup Backend

1. Masuk ke folder backend:
   ```bash
   cd be
   npm install
   ```

2. Buat database baru bernama `toko_roti` di MySQL/MariaDB:
   ```sql
   CREATE DATABASE toko_roti;
   ```

3. Buat file `.env` di dalam folder `be/`:
   ```dotenv
   DATABASE_URL="mysql://root:@localhost:3306/toko_roti"
   ```
   > Sesuaikan `root` (user) dan password kalau MySQL kamu pakai kredensial berbeda.

4. Jalankan migrasi Prisma:
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

5. Seed database (membuat akun demo & produk awal):
   ```bash
   npx ts-node prisma/seed.ts
   ```

6. Jalankan server:
   ```bash
   npm run start:dev
   ```
   Backend akan jalan di `http://localhost:3000`.

## ⚙️ Setup Frontend

1. Masuk ke folder frontend:
   ```bash
   cd bakery-app
   npm install
   ```

2. Pastikan backend sudah jalan di `http://localhost:3000` (base URL API sudah di-hardcode di `src/services/api.js`).

3. Jalankan dev server:
   ```bash
   npm run dev
   ```
   Frontend akan jalan di `http://localhost:5173` (default Vite).

## 🔑 Akun Demo

Setelah seeding berhasil, gunakan akun berikut untuk login:

| Role       | Username     | Password   |
|------------|--------------|------------|
| Superadmin | `superadmin` | `admin123` |
| Admin      | `admin`      | `admin123` |

## 📝 Catatan

- Pastikan MySQL/MariaDB service kamu sudah nyala sebelum menjalankan `prisma migrate dev`.
- Kalau port `3306`, `3000`, atau `5173` bentrok dengan service lain, sesuaikan konfigurasinya di `.env` (backend) atau `vite.config.js` (frontend).
- Script seed (`prisma/seed.ts`) akan otomatis membuat akun demo di atas beserta beberapa produk roti contoh.

## 📄 License

UNLICENSED — project pribadi/portofolio.
