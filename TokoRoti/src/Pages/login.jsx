import { useState } from "react";
import { useNavigate, Link } from "react-router-dom"; // Menambahkan Link di sini
import Footer from "../component/Footer";
import api from "../service/api";

export default function Login({ setRole }) {
  const [error, setError] = useState(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const response = await api.post("/users/login", {
        username,
        password,
      });

      console.log("LOGIN RESPONSE:", response.data);
      const user = response.data.data;

      localStorage.setItem("token", user.token);
      localStorage.setItem("role", user.role);
      setRole(user.role);
      setError(null);

      // Navigasi berdasarkan Role
      if (["admin", "superadmin"].includes(user.role)) {
        navigate("/admin/orders");
      } else if (user.role === "Kasir") {
        navigate("/kasir");
      } else {
        // Antisipasi jika ada role umum/pembeli agar tidak stuck di halaman login
        navigate("/"); 
      }

    } catch (err) {
      console.log(err);
      
      // Mengamankan pesan error agar selalu berupa string (menghindari crash jika API mengirim object)
      const errorMsg = err.response?.data?.message || err.response?.data?.errors || "Login gagal";
      setError(typeof errorMsg === "object" ? "Terjadi kesalahan pada server" : errorMsg);
    }
  }

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-[#ececec]">
        <div className="w-[420px] bg-[#f5f5f5] rounded-2xl border border-gray-300 shadow-md px-8 py-10">
          
          <h1 className="text-center text-2xl font-bold text-gray-700 mb-8">
            Login/Sign In
          </h1>

          <form className="flex flex-col gap-5" onSubmit={handleLogin}>
            
            {/* USERNAME */}
            <div className="flex flex-col gap-2">
              <label className="font-semibold text-gray-700">Username</label>
              <input
                type="text"
                placeholder="username"
                className="w-full h-11 px-4 rounded-xl border border-gray-300 outline-none focus:border-blue-500 bg-white"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            {/* PASSWORD */}
            <div className="flex flex-col gap-2">
              <label className="font-semibold text-gray-700">Password</label>
              <input
                type="password"
                placeholder="password"
                className="w-full h-11 px-4 rounded-xl border border-gray-300 outline-none focus:border-blue-500 bg-white"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <span className="text-red-500 text-sm font-medium">
                {error}
              </span>
            )}

            {/* BUTTON SUBMIT */}
            <button
              type="submit"
              className="mt-2 h-11 rounded-xl bg-gray-600 hover:bg-gray-700 transition text-white font-bold cursor-pointer"
            >
              Login
            </button>

            {/* LINK REGISTER */}
            <div className="text-center text-sm text-gray-600 mt-2">
              Belum punya akun?{" "}
              <Link 
                to="/register" 
                className="text-blue-500 hover:text-blue-600 hover:underline font-semibold"
              >
                Daftar di sini
              </Link>
            </div>

          </form>

        </div>
      </div>

      <Footer />
    </>
  );
}