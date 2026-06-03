import { useEffect, useState } from "react";
import { Pencil, Trash2, Plus, Package } from "lucide-react";
import Admin from "./navbar";
import api from "../service/api";

const categories = [
  "Roti",
  "Kue",
  "Donat",
  "Side Menu",
];

const defaultForm = {
  id: null,
  name: "",
  price: "",
  stock: "",
  category: "",
  description: "",
  image: "",
};

export default function Editmenu({ setRole }) {
  const [activeTab, setActiveTab] = useState("product");
  const [product, setProduct] = useState(null);
  const [products, setProducts] = useState([]);

  async function fetchProducts() {
    try {
      const response = await api.get("/products");
      setProducts(response.data.data);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  async function deleteStock(id) {
    try {
      const selected = products.find((item) => item.id === id);
      if (!selected || selected.stock <= 0) return;
      await api.patch(`/products/${id}`, { stock: selected.stock - 1 });
      fetchProducts();
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  }

  async function incItem(id) {
    try {
      const selected = products.find((item) => item.id === id);
      if (!selected) return;
      await api.patch(`/products/${id}`, { stock: selected.stock + 1 });
      fetchProducts();
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  }

  async function saveData(e) {
    e.preventDefault();
    try {
      const payload = {
        name: product.name,
        price: Number(product.price),
        category: product.category,
        stock: Number(product.stock),
        description: product.description,
        image: product.image,
      };

      if (product.id === null) {
        await api.post("/products", payload);
      } else {
        await api.patch(`/products/${product.id}`, payload);
      }

      fetchProducts();
      setProduct(null);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  }

  async function deleted(id) {
    try {
      await api.delete(`/products/${id}`);
      fetchProducts();
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  }

  return (
    <div className="min-h-screen bg-[#ececec] text-[#242424]">
      <Admin setRole={setRole} />

      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* TAB */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab("product")}
              className={`px-5 py-2 rounded-xl font-bold transition cursor-pointer ${
                activeTab === "product" ? "bg-[#242424] text-white" : "bg-white text-[#242424]"
              }`}
            >
              Product Data
            </button>

            <button
              onClick={() => setActiveTab("stock")}
              className={`px-5 py-2 rounded-xl font-bold transition cursor-pointer ${
                activeTab === "stock" ? "bg-[#242424] text-white" : "bg-white text-[#242424]"
              }`}
            >
              Stock Management
            </button>
          </div>

          <button
            className="flex items-center gap-2 bg-[#242424] text-white px-5 py-2 rounded-xl font-bold hover:opacity-90 transition cursor-pointer"
            onClick={() => setProduct({ ...defaultForm })}
          >
            <Plus size={18} />
            Add Product
          </button>
        </div>

        {/* PRODUCT TAB */}
        {activeTab === "product" && (
          <div className="grid grid-cols-3 gap-6">
            {products.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-md">
                <div className="h-48 bg-[#242424] flex items-center justify-center">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <Package size={50} className="text-white" />
                  )}
                </div>

                <div className="p-5">
                  <h1 className="text-xl font-bold">{item.name}</h1>
                  <p className="mt-2 text-gray-600">{item.category}</p>
                  <p className="mt-2 font-bold">Rp {item.price.toLocaleString()}</p>
                  <p className="mt-1">Stock : {item.stock}</p>

                  <div className="flex gap-3 mt-5">
                    <button
                      className="flex-1 h-10 rounded-xl bg-[#242424] text-white font-bold flex items-center justify-center gap-2 hover:opacity-90 transition cursor-pointer"
                      onClick={() => setProduct(item)}
                    >
                      <Pencil size={18} />
                      Edit
                    </button>

                    <button
                      className="w-12 rounded-xl border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition flex items-center justify-center cursor-pointer"
                      onClick={() => deleted(item.id)}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* STOCK TAB */}
        {activeTab === "stock" && (
          <div className="flex flex-col gap-5">
            {products.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-5 flex items-center justify-between shadow-md"
              >
                <div>
                  <h1 className="text-lg font-bold">{item.name}</h1>
                  <p className="text-gray-500">Current Stock : {item.stock}</p>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    className="w-10 h-10 rounded-xl bg-[#242424] text-white text-xl font-bold cursor-pointer"
                    onClick={() => deleteStock(item.id)}
                  >
                    -
                  </button>

                  <span className="text-xl font-bold">{item.stock}</span>

                  <button
                    className="w-10 h-10 rounded-xl bg-[#242424] text-white text-xl font-bold cursor-pointer"
                    onClick={() => incItem(item.id)}
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL */}
      {product && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="w-[500px] bg-white rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold text-[#242424]">
                {product.id === null ? "Add Product" : "Edit Product"}
              </h1>
              <button
                onClick={() => setProduct(null)}
                className="text-2xl font-bold text-gray-500 hover:text-black cursor-pointer"
              >
                ×
              </button>
            </div>

            <form onSubmit={saveData} className="flex flex-col gap-5">
              <input
                type="text"
                name="name"
                placeholder="Product Name"
                value={product.name}
                onChange={handleChange}
                required
                className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none"
              />

              <input
                type="number"
                name="price"
                placeholder="Price"
                value={product.price}
                onChange={handleChange}
                required
                className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none"
              />

              <input
                type="number"
                name="stock"
                placeholder="Stock"
                value={product.stock}
                onChange={handleChange}
                required
                className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none"
              />

              <select
                name="category"
                value={product.category}
                onChange={handleChange}
                required
                className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none"
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>

              <input
                type="text"
                name="image"
                placeholder="Image URL"
                value={product.image}
                onChange={handleChange}
                className="w-full h-11 border border-gray-300 rounded-xl px-4 outline-none"
              />

              <textarea
                name="description"
                placeholder="Description"
                value={product.description}
                onChange={handleChange}
                className="w-full h-32 border border-gray-300 rounded-xl p-4 outline-none resize-none"
              />

              <div className="flex gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setProduct(null)}
                  className="flex-1 h-11 rounded-xl border border-gray-300 font-bold hover:bg-gray-100 transition cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 h-11 rounded-xl bg-[#242424] text-white font-bold hover:opacity-90 transition cursor-pointer"
                >
                  {product.id === null ? "Add Product" : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}