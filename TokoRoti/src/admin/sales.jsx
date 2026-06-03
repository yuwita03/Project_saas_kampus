import { useState, useEffect } from "react";
import api from "../service/api";

export default function Sales() {
  const [todaySales, setTodaySales] = useState([]);

  useEffect(() => {
    async function fetchSales() {
      try {
        const response = await api.get("/orders/report");
        setTodaySales(response.data.data.products.slice(0, 5));
      } catch (error) {
        console.log(error.response?.data || error.message);
      }
    }
    fetchSales();
  }, []);
  
  return (
    <div className="bg-[#242424] rounded-2xl p-5 text-white">
      <h2 className="text-lg font-bold mb-4">PENJUALAN HARIAN</h2>
      <div className="space-y-3">
        {todaySales.map((item) => (
          <div key={item.productId} className="flex items-center justify-between bg-[#1a1a1a] rounded-xl px-4 py-3">
            <div>
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-gray-400">{item.totalQty} terjual</p>
            </div>
            <p className="font-bold">Rp {item.totalRevenue.toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}