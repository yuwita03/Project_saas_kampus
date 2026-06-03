import { useState, useEffect } from "react";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import { useNavigate, useParams } from "react-router-dom";
import api from "../service/api";

export default function Deskripsi({ cart, setCart, totalHarga, deleteItem, incItem, role, setRole }) {
  const [qty, setQty] = useState(1);
  const [item, setItem] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchProduct() {
      try {
        const response = await api.get(`/products/${id}`);
        setItem(response.data.data);
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    }
    fetchProduct();
  }, [id]);

  function addToCart(product) {
    const exist = cart.find((i) => i.id === product.id);
    if (exist) {
      setCart(cart.map((i) => i.id === product.id ? { ...i, qty: i.qty + product.qty } : i));
    } else {
      setCart([...cart, product]);
    }
  }

  function incQty() { setQty((prev) => prev + 1); }
  function decQty() { if (qty > 1) setQty((prev) => prev - 1); }

  if (!item) return <div className="min-h-screen flex items-center justify-center bg-[#f5f5f5]">Loading...</div>;

  const subTotal = qty * item.price;

  return (
    <>
      <Navbar cart={cart} setCart={setCart} incItem={incItem} deleteItem={deleteItem} totalHarga={totalHarga} role={role} setRole={setRole} />

      <div className="min-h-screen bg-[#f5f5f5] text-[#242424]">
        <div className="max-w-6xl mx-auto px-6 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr_300px] gap-10 items-start">

            {/* IMAGE */}
            <div className="w-full h-[420px] bg-gray-300 rounded-2xl overflow-hidden shadow-sm">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            </div>

            {/* DETAIL */}
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="bg-[#C27C3D] text-white text-xs px-3 py-1 rounded-full font-semibold">Best Seller</span>
                <span className="text-sm text-gray-500">Fresh Today</span>
              </div>

              <h1 className="text-5xl font-black leading-tight mb-4">{item.name}</h1>
              <p className="text-3xl font-bold text-[#C27C3D] mb-6">Rp. {item.price.toLocaleString()}</p>

              <div className="flex items-center gap-3 mb-8 text-sm text-gray-500">
                <span>⭐ 4.9 Rating</span>
                <span>•</span>
                <span>120+ Terjual</span>
              </div>

              <p className="leading-8 text-gray-700 text-[15px] mb-8 max-w-xl">{item.description}</p>
            </div>

            {/* BUY BOX */}
            <div className="bg-white border rounded-3xl p-6 sticky top-6 shadow-sm">
              <h2 className="text-2xl font-black mb-6">Atur Jumlah</h2>

              <div className="flex items-center justify-between border rounded-xl px-4 py-3 mb-6">
                <button className="w-8 h-8 rounded-lg border hover:bg-gray-100 cursor-pointer text-lg font-bold" onClick={decQty}>-</button>
                <span className="font-bold text-lg">{qty}</span>
                <button className="w-8 h-8 rounded-lg border hover:bg-gray-100 cursor-pointer text-lg font-bold" onClick={incQty}>+</button>
              </div>

              <div className="flex items-center justify-between mb-8">
                <span className="text-gray-500 font-medium">Subtotal</span>
                <span className="text-2xl font-black text-[#C27C3D]">Rp {subTotal.toLocaleString()}</span>
              </div>

              <div className="space-y-3">
                <button
                  className="w-full bg-[#C27C3D] hover:opacity-90 transition text-white py-3 rounded-xl font-bold cursor-pointer"
                  onClick={() => { addToCart({ ...item, qty }); navigate("/checkout"); }}
                >
                  Beli Sekarang
                </button>

                <button
                  className="w-full border-2 border-[#C27C3D] text-[#C27C3D] py-3 rounded-xl font-bold hover:bg-[#C27C3D] hover:text-white transition cursor-pointer"
                  onClick={() => addToCart({ ...item, qty })}
                >
                  + Keranjang
                </button>
              </div>

              <div className="border-t mt-8 pt-5 space-y-3 text-sm text-gray-500">
                <p>🔥 dipanggang hari ini</p>
                <p>🚚 a aaaa a a a a a</p>
                <p>🧈 Menggunakan butter mentega</p>
              </div>
            </div>

          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}