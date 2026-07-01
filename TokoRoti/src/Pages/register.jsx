import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Footer from "../component/Footer";
import api from "../service/api";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  // Handle perubahan input form
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle submit form ke backend
  async function handleRegister(e) {
    e.preventDefault();
    setError(null);

    if (formData.password.length < 6) {
      setError("Password minimal harus 6 karakter");
      return;
    }

    try {
      const response = await api.post("/users", {
        name: formData.name,
        username: formData.username,
        email: formData.email,
        password: formData.password,
      });

      console.log("REGISTER RESPONSE:", response.data);
      setSuccess(true);
      
      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (err) {
      console.log(err);
      const errorMsg = err.response?.data?.message || err.response?.data?.errors || "Registrasi gagal";
      setError(typeof errorMsg === "object" ? "Data yang Anda masukkan tidak valid" : errorMsg);
    }
  }

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-[#ececec] py-12">
        <div className="w-[420px] bg-[#f5f5f5] rounded-2xl border border-gray-300 shadow-md px-8 py-10">
          
          <h1 className="text-center text-2xl font-bold text-gray-700 mb-8">
            Daftar Akun Baru
          </h1>

          <form className="flex flex-col gap-5" onSubmit={handleRegister}>
            
            {/* NAMA */}
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="font-semibold text-gray-700">Nama Lengkap</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Nama lengkap Anda"
                required
                className="w-full h-11 px-4 rounded-xl border border-gray-300 outline-none focus:border-blue-500 bg-white"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            {/* USERNAME */}
            <div className="flex flex-col gap-2">
              <label htmlFor="username" className="font-semibold text-gray-700">Username</label>
              <input
                id="username"
                type="text"
                name="username"
                placeholder="username"
                required
                className="w-full h-11 px-4 rounded-xl border border-gray-300 outline-none focus:border-blue-500 bg-white"
                value={formData.username}
                onChange={handleChange}
              />
            </div>

            {/* EMAIL */}
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="font-semibold text-gray-700">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="nama@email.com"
                required
                className="w-full h-11 px-4 rounded-xl border border-gray-300 outline-none focus:border-blue-500 bg-white"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            {/* PASSWORD */}
            <div className="flex flex-col gap-2">
              <label htmlFor="password" className="font-semibold text-gray-700">Password</label>
              <input
                id="password"
                type="password"
                name="password"
                placeholder="Minimal 6 karakter"
                required
                minLength={6}
                className="w-full h-11 px-4 rounded-xl border border-gray-300 outline-none focus:border-blue-500 bg-white"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            {/* NOTIFIKASI */}
            {error && <span className="text-red-500 text-sm font-medium">{error}</span>}
            {success && (
              <span className="text-green-600 text-sm font-medium bg-green-50 p-2 rounded-lg border border-green-200 text-center">
                Registrasi berhasil! Mengalihkan...
              </span>
            )}

            {/* TOMBOL SUBMIT */}
            <button
              type="submit"
              disabled={success}
              className={`mt-2 h-11 rounded-xl font-bold text-white transition ${
                success ? "bg-green-500 cursor-not-allowed" : "bg-gray-600 hover:bg-gray-700 cursor-pointer"
              }`}
            >
              {success ? "Berhasil" : "Daftar Sekarang"}
            </button>

            {/* NAVIGATION LINK */}
            <div className="text-center text-sm text-gray-600 mt-2">
              Sudah punya akun?{" "}
              <Link to="/login" className="text-blue-500 hover:text-blue-600 hover:underline font-semibold">
                Login di sini
              </Link>
            </div>
          </form>

        </div>
      </div>
      <Footer />
    </>
  );
}