import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../service/api";

export default function ProductList({ category, setCart, cart }) {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await api.get("/products");
        const data = response.data.data;
        const filtered = category === "all"
          ? data
          : data.filter((item) => item.category === category);
        setProducts(filtered);
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    }
    fetchProducts();
  }, [category]);

  return (
    <div className="grid grid-cols-3 xl:grid-cols-5 gap-4">
      {products.map((item) => (
        <button
          className="bg-white rounded-2xl p-4 text-left hover:shadow-md transition cursor-pointer"
          key={item.id}
          onClick={() => navigate(`/product/${item.id}`)}
        >
          <div className="h-24 bg-[#ececec] rounded-xl mb-3 overflow-hidden">
            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
          </div>
          <p className="font-bold text-sm">{item.name}</p>
          <p className="text-gray-500 text-xs mt-1">Rp {item.price.toLocaleString()}</p>
        </button>
      ))}
    </div>
  );
}