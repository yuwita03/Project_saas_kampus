import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../service/api";

export default function Payment({
  totalHarga,
  cart,
  setCart,
}) {

  const navigate =
    useNavigate();

  const [loading, setLoading] =
    useState(false);

  const [
    paymentMethod,
    setPaymentMethod,
  ] = useState("");

  const methods = [
    "Bank Transfer",
    "E-Wallet",
    "QRIS",
    "Credit Card",
  ];

  async function handlePay() {

    if (!paymentMethod) {

      alert(
        "Choose payment method"
      );

      return;
    }

    if (cart.length === 0) {

      alert("Cart kosong");

      return;
    }

    try {

      setLoading(true);

      const payload = {

        paymentMethod,

        items:
          cart.map((item) => ({
            productId: item.id,
            qty: item.qty,
          })),
      };

      const res =
        await api.post(
          "/orders",
          payload
        );

      const orderId =
        res.data.data.id;

      setCart([]);

      navigate(
        `/receipt/${orderId}`
      );

    } catch (error) {

      console.log(
        error.response?.data ||
        error.message
      );

      alert(
        "Payment failed"
      );

    } finally {

      setLoading(false);
    }
  }

  return (

    <div className="min-h-screen bg-[#ececec]">

      <div className="max-w-6xl mx-auto py-10 px-6">

        <div className="mb-8">

          <h1 className="text-4xl font-bold text-[#242424]">
            Payment
          </h1>

          <p className="text-gray-500 mt-2">
            Complete your payment
          </p>

        </div>

        <div className="grid grid-cols-2 gap-8">

          {/* LEFT */}
          <div className="bg-white rounded-2xl p-6 shadow-md">

            <h1 className="text-2xl font-bold mb-6">
              Order Summary
            </h1>

            <div className="flex flex-col gap-4">

              {cart.map((item) => (

                <div
                  key={item.id}
                  className="flex items-center justify-between border-b pb-4"
                >

                  <div>

                    <h1 className="font-bold text-lg">
                      {item.name}
                    </h1>

                    <p className="text-gray-500">
                      Qty : {item.qty}
                    </p>

                  </div>

                  <p className="font-bold">

                    Rp {(item.price * item.qty)
                      .toLocaleString("id-ID")}

                  </p>

                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between">

              <h1 className="text-2xl font-bold">
                Total
              </h1>

              <h1 className="text-2xl font-bold text-[#242424]">

                Rp {totalHarga
                  .toLocaleString("id-ID")}

              </h1>

            </div>

          </div>

          {/* RIGHT */}
          <div className="bg-white rounded-2xl p-6 shadow-md">

            <h1 className="text-3xl font-bold text-[#242424] mb-2">
              Payment Method
            </h1>

            <p className="text-gray-500 mb-8">
              Choose your payment
            </p>

            <div className="flex flex-col gap-3">

              {methods.map((method) => (

                <button
                  key={method}

                  onClick={() =>
                    setPaymentMethod(method)
                  }

                  className={`w-full border rounded-xl px-4 py-4 text-left transition ${
                    paymentMethod === method
                      ? "bg-[#242424] text-white"
                      : "hover:bg-gray-100"
                  }`}
                >

                  {method}

                </button>
              ))}
            </div>

            {paymentMethod === "QRIS" && (

              <div className="mt-8 flex justify-center">

                <div className="w-[220px] h-[220px] bg-[#242424] rounded-2xl flex items-center justify-center text-white text-2xl font-bold">

                  QRIS

                </div>

              </div>
            )}

            <button
              onClick={handlePay}

              disabled={loading}

              className="mt-10 w-full h-12 rounded-xl bg-[#242424] text-white font-bold hover:opacity-90 transition cursor-pointer disabled:opacity-50"
            >

              {loading
                ? "Processing..."
                : "Pay Now"}

            </button>

            <button
              onClick={() => navigate(-1)}

              className="mt-3 w-full h-12 rounded-xl border font-bold hover:bg-gray-100 transition"
            >

              Cancel

            </button>

          </div>

        </div>

      </div>

    </div>
  );
}