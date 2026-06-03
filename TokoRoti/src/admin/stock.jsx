import { useState, useEffect } from "react";
import api from "../service/api";

export default function Stock() {
  const [lowStock, setLowStock] = useState([]);

  useEffect(() => {
    async function fetchLowStock() {
      try {
        const response = await api.get("/products");
        const filtered = response.data.data
          .filter((item) => item.stock <= 10)
          .sort((a, b) => a.stock - b.stock);
        setLowStock(filtered);
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    }
    fetchLowStock();
  }, []);

  return (
    <div className="bg-[#242424] rounded-2xl p-5 text-white">
      <h2 className="text-lg font-bold mb-4">LOW STOCK</h2>
      <div className="space-y-3">
        {lowStock.length === 0 && (
          <p className="text-gray-400 text-sm">Semua stok aman</p>
        )}
        {lowStock.map((item) => (
          <div key={item.id} className="flex items-center justify-between bg-[#1a1a1a] rounded-xl px-4 py-3">
            <p className="font-semibold">{item.name}</p>
            <span className="bg-red-500 text-white text-sm px-3 py-1 rounded-md">
              {item.stock} left
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}