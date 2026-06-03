import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../service/api";
import jsPDF from "jspdf";

export default function Kasir({ cart, setCart, incItem, deleteItem, totalHarga, role, setRole }) {
  const [uangDiterima, setUangDiterima] = useState(0);
  const [category, setCategory] = useState("all");
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const navi = useNavigate();
  const kembalian = Math.max(0, uangDiterima - totalHarga);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await api.get("/products");
        const data = response.data.data;
        setProducts(data);
        const uniqueCategories = [...new Set(data.map((item) => item.category))];
        setCategories(uniqueCategories);
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    }
    fetchProducts();
  }, []);

  const filtered = category === "all"
    ? products
    : products.filter((item) => item.category === category);

  function addToCart(product) {
    const exist = cart.find((item) => item.id === product.id);
    if (exist) {
      setCart(cart.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  }

  function cetakStruk() {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("TOKO WIBU", 105, 20, { align: "center" });
    doc.setFontSize(10);
    doc.text(`Tanggal: ${new Date().toLocaleDateString()}`, 20, 35);
    doc.text("=".repeat(50), 20, 40);
    let y = 50;
    cart.forEach((item) => {
      doc.text(`${item.name}`, 20, y);
      doc.text(`x${item.qty}`, 100, y);
      doc.text(`Rp ${(item.price * item.qty).toLocaleString()}`, 150, y);
      y += 10;
    });
    doc.text("=".repeat(50), 20, y);
    doc.text(`Total: Rp ${totalHarga.toLocaleString()}`, 20, y + 10);
    doc.text(`Uang Diterima: Rp ${uangDiterima.toLocaleString()}`, 20, y + 20);
    doc.text(`Kembalian: Rp ${kembalian.toLocaleString()}`, 20, y + 30);
    doc.save("struk.pdf");
  }

  return (
    <div className="min-h-screen bg-[#ececec]">
      <nav className="w-full h-14 bg-[#1f1f1f] flex items-center justify-between px-6">
        <h1 className="text-white font-bold text-xl">KASIR</h1>
        <div className="flex items-center gap-3">
          <span className="text-white text-sm font-bold">👤 {role}</span>
          <button
            onClick={() => { setRole("guest"); navi("/"); }}
            className="px-3 py-1 rounded-md text-red-400 font-bold text-sm hover:bg-white hover:text-black transition cursor-pointer"
          >
            LOGOUT
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto py-6 px-4 flex gap-6">
        {/* KIRI - PRODUK */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="flex gap-2">
            <button
              onClick={() => setCategory("all")}
              className={`px-4 py-1.5 rounded-xl text-sm font-bold transition cursor-pointer ${category === "all" ? "bg-[#242424] text-white" : "bg-white text-[#242424] hover:bg-gray-100"}`}
            >
              Semua
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-1.5 rounded-xl text-sm font-bold transition cursor-pointer ${category === cat ? "bg-[#242424] text-white" : "bg-white text-[#242424] hover:bg-gray-100"}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((item) => (
              <button
                key={item.id}
                onClick={() => addToCart(item)}
                className="bg-white rounded-2xl p-4 text-left hover:shadow-md transition cursor-pointer"
              >
                <div className="h-24 bg-[#ececec] rounded-xl mb-3 overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <p className="font-bold text-sm">{item.name}</p>
                <p className="text-gray-500 text-xs mt-1">Rp {item.price.toLocaleString()}</p>
              </button>
            ))}
          </div>
        </div>

        {/* KANAN - CART */}
        <div className="w-80 bg-white rounded-2xl p-5 flex flex-col gap-4 h-fit sticky top-6">
          <h2 className="font-bold text-lg">Pesanan</h2>

          <div className="flex flex-col gap-3 min-h-[200px]">
            {cart.length === 0 ? (
              <p className="text-gray-400 text-sm text-center mt-8">Belum ada pesanan</p>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-sm">{item.name}</p>
                    <p className="text-xs text-gray-500">Rp {(item.price * item.qty).toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => deleteItem(item)} className="w-6 h-6 rounded-md border flex items-center justify-center text-sm hover:bg-gray-100 cursor-pointer">-</button>
                    <span className="text-sm font-bold">{item.qty}</span>
                    <button onClick={() => incItem(item)} className="w-6 h-6 rounded-md border flex items-center justify-center text-sm hover:bg-gray-100 cursor-pointer">+</button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="border-t pt-4 flex flex-col gap-3">
            <div className="flex justify-between">
              <span className="text-gray-500 text-sm">Total</span>
              <span className="font-bold">Rp {totalHarga.toLocaleString()}</span>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs text-gray-500">Uang diterima</label>
              <input
                type="number"
                placeholder="0"
                onChange={(e) => setUangDiterima(Number(e.target.value))}
                className="w-full h-10 border border-gray-300 rounded-xl px-3 outline-none focus:border-[#242424]"
              />
            </div>

            <div className="flex justify-between bg-[#ececec] px-4 py-3 rounded-xl">
              <span className="text-sm text-gray-500">Kembalian</span>
              <span className="font-bold">Rp {kembalian.toLocaleString()}</span>
            </div>

            <button
              onClick={() => { cetakStruk(); setCart([]); }}
              className="w-full py-3 rounded-xl bg-[#242424] text-white font-bold hover:opacity-90 transition cursor-pointer"
            >
              Bayar & Cetak Struk
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}