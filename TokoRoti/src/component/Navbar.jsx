import CartDrop from "./cart";

import {
  useNavigate,
} from "react-router-dom";

import headerImg
from "../data/Img/header-bg.jpeg";

export default function Navbar({
  cart,
  incItem,
  totalHarga,
  deleteItem,
}) {

  const navigate =
    useNavigate();

  // LOCAL STORAGE
  const token =
    localStorage.getItem(
      "token"
    );

  const role =
    localStorage.getItem(
      "role"
    ) || "guest";

  const username =
    localStorage.getItem(
      "username"
    );

  function handleLogout() {

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "role"
    );

    localStorage.removeItem(
      "username"
    );

    navigate("/");

    window.location.reload();
  }

  return (
    <>
      <header className="bg-[#ececec]">

        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

          {/* LEFT */}
          <div>

            <h1 className="text-2xl font-bold tracking-wide">

              TOKO ROTI

            </h1>

          </div>

          {/* CENTER */}
          <div className="flex justify-center gap-4">

            {(role === "admin" ||
              role === "superadmin" ||
              role === "kasir") && (

              <button
                onClick={() =>
                  navigate("/admin")
                }

                className="cursor-pointer px-4 py-1 rounded-md text-sm font-bold transition hover:bg-[#242424] hover:text-white"
              >

                Dashboard

              </button>
            )}

          </div>

          {/* RIGHT */}
          <div className="flex justify-end items-center gap-4">

            {/* LOGIN */}
            {!token ? (

              <span
                className="cursor-pointer text-xl"

                onClick={() =>
                  navigate("/login")
                }
              >

                👤

              </span>

            ) : (

              <>
                <span className="font-medium">

                  Hi, {username}

                </span>

                <button
                  type="button"

                  className="px-3 py-1 rounded-md text-red-500 font-bold transition hover:bg-[#242424] cursor-pointer"

                  onClick={handleLogout}
                >

                  LOGOUT

                </button>
              </>
            )}

            {/* CART */}
            <div className="relative">

              <CartDrop
                incItem={incItem}
                deleteItem={deleteItem}
                total={totalHarga}
                cart={cart}
                navigate={navigate}
              />

            </div>

          </div>

        </div>

      </header>

      {/* HERO */}
      <div className="w-full h-[300px] overflow-hidden relative text-white">

        <img
          src={headerImg}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/30" />

        <ul className="absolute top-10 left-1/2 -translate-x-1/2 flex gap-8 font-semibold text-xl">

          <button
            onClick={() =>
              navigate("/")
            }
          >

            <li className="cursor-pointer hover:text-orange-100">

              Menu

            </li>

          </button>

        </ul>

      </div>
    </>
  );
}