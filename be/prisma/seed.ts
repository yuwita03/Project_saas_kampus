import { PrismaClient } from '@prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import * as bcrypt from 'bcrypt';
import 'dotenv/config';

const dbUrl = new URL(process.env.DATABASE_URL as string);

const adapter = new PrismaMariaDb({
  host: dbUrl.hostname,
  port: Number(dbUrl.port) || 3306,
  user: dbUrl.username,
  password: dbUrl.password,
  database: dbUrl.pathname.slice(1),
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('=== Memulai Proses Seeding Database ===');

  // 1. Pembuatan Akun Superadmin
  const adminPassword = await bcrypt.hash('admin123', 10);
  
  // Menggunakan upsert agar tidak error duplikat jika script dijalankan ulang
const superadmin = await prisma.user.upsert({
  where: { username: 'superadmin' },
  update: {
    password: adminPassword,
    role: 'superadmin',
    email: 'superadmin@gmail.com',
    name: 'Super Admin',
  },
  create: {
    username: 'superadmin',
    email: 'superadmin@gmail.com',
    password: adminPassword,
    name: 'Super Admin',
    role: 'superadmin',
  },
});
  const admin = await prisma.user.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      email: 'admin@gmail.com',
      password: adminPassword,
      name: 'Admin',
      role: 'admin',
    },
  });
  console.log(`[USER] Akun superadmin siap: ${superadmin.username}`);

  // 2. Pembuatan Data Produk Roti Beserta URL Gambar
  const bakeryProducts = [
    {
      name: 'Choco Lava Croissant',
      price: 22000,
      category: 'Pastry',
      stock: 35,
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop',
      description: 'Croissant renyah berlapis dengan isian cokelat lumer premium di dalamnya.'
    },
    {
      name: 'Premium Butter Croissant',
      price: 18000,
      category: 'Pastry',
      stock: 40,
      image: 'https://images.unsplash.com/photo-1623334024219-c11691999842?q=80&w=600&auto=format&fit=crop',
      description: 'Croissant klasik khas Prancis dengan aroma butter mentega yang kuat dan tekstur flaky.'
    },
    {
      name: 'Soft Whole Wheat Bread',
      price: 25000,
      category: 'Roti Tawar',
      stock: 20,
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop',
      description: 'Roti tawar gandum utuh yang kaya serat, sangat lembut, dan cocok untuk menu diet sehat.'
    },
    {
      name: 'Double Cheese Loaf',
      price: 28000,
      category: 'Roti Sobek',
      stock: 15,
      image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=600&auto=format&fit=crop',
      description: 'Roti sobek lembut dengan kombinasi keju cheddar di dalam dan taburan keju kering di luar.'
    },
    {
      name: 'Almond Cinnamon Roll',
      price: 24000,
      category: 'Roti Manis',
      stock: 25,
      image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?q=80&w=600&auto=format&fit=crop',
      description: 'Roti gulung kayu manis beraroma harum dengan topping gurih kacang almond slice.'
    },
    {
      name: 'Classic Strawberry Gateau',
      price: 45000,
      category: 'Kue',
      stock: 10,
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600&auto=format&fit=crop',
      description: 'Kue spons lembut berlapis krim vanila segar dan potongan buah stroberi asli di atasnya.'
    }
  ];

  console.log('Menyisipkan data produk roti...');
  for (const product of bakeryProducts) {
    await prisma.product.create({
      data: product,
    });
    console.log(`[PRODUCT] Produk ditambahkan: ${product.name}`);
  }

  console.log('=== Seeding Data Selesai Sukses! ===');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });