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

export default function App() {

  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("all");
  const [role, setRole] = useState("guest");
  const [receipt, setReceipt] = useState([]);

  const filtered =
    category === "all"
      ? product
      : product.filter(item => item.category === category);

  function deleteItem(product) {

    const exist =
      cart.find(item => item.id === product.id);

    if (exist.qty === 1) {

      setCart(
        cart.filter(item => item.id !== product.id)
      );

    } else {

      const update =
        cart.map(item => {

          if (item.id === product.id) {

            return {
              ...item,
              qty: item.qty - 1
            };
          }

          return item;
        });

      setCart(update);
    }
  }

  function incItem(product) {

    const exist =
      cart.find(item => item.id === product.id);

    if (exist) {

      const update =
        cart.map(item => {

          if (item.id === product.id) {

            return {
              ...item,
              qty: item.qty + 1
            };
          }

          return item;
        });

      setCart(update);
    }
  }

  const totalHarga =
    cart.reduce((total, item) => {
      return total + (item.price * item.qty);
    }, 0);

  return (
    <BrowserRouter>

      <Routes>

        {/* GUEST */}
        <Route path="/" element={<Menu cart={cart} setCart={setCart} deleteItem={deleteItem} incItem={incItem} totalHarga={totalHarga} filtered={filtered} setCategory={setCategory} category={category} role={role} setRole={setRole} />} />
        <Route path="/product/:id" element={<Deskripsi cart={cart} setCart={setCart} incItem={incItem} deleteItem={deleteItem} totalHarga={totalHarga} role={role} setRole={setRole} />} />

        <Route path="/checkout" element={<Checkout cart={cart} setCart={setCart} totalHarga={totalHarga} deleteItem={deleteItem} incItem={incItem} filtered={filtered} role={role} setRole={setRole} />} />

        <Route path="/login" element={<Login role={role} setRole={setRole} cart={cart} setCart={setCart} incItem={incItem} deleteItem={deleteItem} totalHarga={totalHarga} />} />

        <Route path="/payment" element={<Payment cart={cart} totalHarga={totalHarga} receipt={receipt} setReceipt={setReceipt} setCart={setCart} />} />

        <Route path="/receipt/:id" element={<Receipt receipt={receipt} setReceipt={setReceipt} />} />

        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin", "superadmin", "manager"]}>
              <AdminDashboard deleteItem={deleteItem} incItem={incItem} role={role} setRole={setRole} />
            </ProtectedRoute>
          }
        />

        <Route path="/admin/orders" element={
          <ProtectedRoute allowedRoles={["admin", "superadmin", "manager"]}>
            <OrderTable role={role} setRole={setRole} />
          </ProtectedRoute>
        } />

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
            <ProtectedRoute allowedRoles={["admin", "superadmin", "manager" ]}>
              <Reports setRole={setRole} receipt={receipt} setReceipt={setReceipt} />
            </ProtectedRoute>
          }
        />
        {/* KASIR */}
        <Route
          path="/kasir"
          element={
            <ProtectedRoute allowedRoles={["kasir", "admin", "superadmin", 'manager']}>
              <Kasir deleteItem={deleteItem} incItem={incItem} filter={filtered} cart={cart} setCart={setCart} totalHarga={totalHarga} role={role} setRole={setRole} />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}