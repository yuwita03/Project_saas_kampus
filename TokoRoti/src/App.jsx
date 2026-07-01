import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useState } from "react";

import Menu from "./Pages/Menu";
import Checkout from "./Pages/co";
import Deskripsi from "./Pages/deskripsi";
import Login from "./Pages/login";
import Payment from "./Pages/payment";
import Receipt from "./Pages/receipt";

import Kasir from "./kasir/dashboard";

import AdminDashboard from "./admin/dash";
import Editmenu from "./admin/menuEdit";
import StaffManagement from "./admin/staffManage";
import Reports from "./admin/reports";
import OrderTable from "./admin/orderTable";

import ProtectedRoute from "./service/ProtectedRoute";
import product from "./data/produck";
import Register from "./Pages/register";

export default function App() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("all");
  const [role, setRole] = useState("guest");
  const [receipt, setReceipt] = useState([]);

  // Filter produk berdasarkan kategori
  const filtered = category === "all" 
    ? product 
    : product.filter(item => item.category === category);

  // Fungsi hapus/kurangi item dari keranjang
  function deleteItem(targetProduct) {
    const exist = cart.find(item => item.id === targetProduct.id);
    if (!exist) return;

    if (exist.qty === 1) {
      setCart(cart.filter(item => item.id !== targetProduct.id));
    } else {
      setCart(
        cart.map(item =>
          item.id === targetProduct.id ? { ...item, qty: item.qty - 1 } : item
        )
      );
    }
  }

  // Fungsi tambah jumlah item di keranjang
  function incItem(targetProduct) {
    const exist = cart.find(item => item.id === targetProduct.id);
    if (exist) {
      setCart(
        cart.map(item =>
          item.id === targetProduct.id ? { ...item, qty: item.qty + 1 } : item
        )
      );
    }
  }

  // Menghitung total harga belanjaan
  const totalHarga = cart.reduce((total, item) => total + item.price * item.qty, 0);

  return (
    <BrowserRouter>
      <Routes>
        {/* GUEST / PUBLIC ROUTES */}
        <Route 
          path="/" 
          element={
            <Menu 
              cart={cart} 
              setCart={setCart} 
              deleteItem={deleteItem} 
              incItem={incItem} 
              totalHarga={totalHarga} 
              filtered={filtered} 
              setCategory={setCategory} 
              category={category} 
              role={role} 
              setRole={setRole} 
            />
          } 
        />
        
        <Route 
          path="/product/:id" 
          element={
            <Deskripsi 
              cart={cart} 
              setCart={setCart} 
              incItem={incItem} 
              deleteItem={deleteItem} 
              totalHarga={totalHarga} 
              role={role} 
              setRole={setRole} 
            />
          } 
        />

        <Route 
          path="/checkout" 
          element={
            <Checkout 
              cart={cart} 
              setCart={setCart} 
              totalHarga={totalHarga} 
              deleteItem={deleteItem} 
              incItem={incItem} 
              filtered={filtered} 
              role={role} 
              setRole={setRole} 
            />
          } 
        />

        {/* DIHAPUS: Props cart, setCart, incItem, dll yang tidak dipakai di halaman Login */}
        <Route path="/login" element={<Login setRole={setRole} />} />
        <Route path="/register" element={<Register />} />

        <Route path="/payment" element={<Payment cart={cart} totalHarga={totalHarga} receipt={receipt} setReceipt={setReceipt} setCart={setCart} />} />
        
        <Route path="/receipt/:id" element={<Receipt receipt={receipt} setReceipt={setReceipt} />} />

        {/* ADMIN ROUTES */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin", "superadmin", "manager"]}>
              <AdminDashboard deleteItem={deleteItem} incItem={incItem} role={role} setRole={setRole} />
            </ProtectedRoute>
          }
        />

        <Route 
          path="/admin/orders" 
          element={
            <ProtectedRoute allowedRoles={["admin", "superadmin", "manager"]}>
              <OrderTable role={role} setRole={setRole} />
            </ProtectedRoute>
          } 
        />

        <Route
          path="/admin/edit"
          element={
            <ProtectedRoute allowedRoles={["admin", "superadmin", "manager"]}>
              <Editmenu setRole={setRole} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/staff"
          element={
            <ProtectedRoute allowedRoles={["admin", "superadmin", "manager"]}>
              <StaffManagement setRole={setRole} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/reports"
          element={
            <ProtectedRoute allowedRoles={["admin", "superadmin", "manager"]}>
              <Reports setRole={setRole} receipt={receipt} setReceipt={setReceipt} />
            </ProtectedRoute>
          }
        />

        {/* KASIR ROUTES */}
        <Route
          path="/kasir"
          element={
            <ProtectedRoute allowedRoles={["Kasir", "kasir", "admin", "superadmin", "manager"]}>
              <Kasir deleteItem={deleteItem} incItem={incItem} filter={filtered} cart={cart} setCart={setCart} totalHarga={totalHarga} role={role} setRole={setRole} />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}