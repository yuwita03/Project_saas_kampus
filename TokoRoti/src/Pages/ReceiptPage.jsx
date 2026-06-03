// src/components/receipt/ReceiptPage.jsx

import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import api
from "../../services/api";

export default function ReceiptPage() {

  const { id } =
    useParams();

  const navigate =
    useNavigate();

  const [order, setOrder] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const fetchOrder =
    async () => {

    try {

      const res =
        await api.get(
          `/orders/${id}`
        );

      console.log(
        res.data
      );

      setOrder(
        res.data.data
      );

    } catch (error) {

      console.log(
        error.response?.data ||
        error.message
      );

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, []);

  const handleDownload = () => {
    window.print();
  };

  if (loading) {

    return (
      <div className="p-10">
        Loading...
      </div>
    );
  }

  if (!order) {

    return (
      <div className="p-10">
        Order not found
      </div>
    );
  }

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow p-8 print:shadow-none">

        {/* HEADER */}
        <div className="flex justify-between items-center border-b pb-4 mb-6">

          <div>

            <h1 className="text-3xl font-bold">
              Receipt
            </h1>

            <p className="text-gray-500 mt-1">
              Order #{order.id}
            </p>

          </div>

          <button
            onClick={handleDownload}
            className="bg-black text-white px-4 py-2 rounded print:hidden"
          >
            Download PDF
          </button>

        </div>

        {/* INFO */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">

          <div>

            <p className="text-sm text-gray-500">
              Customer
            </p>

            <p className="font-semibold">
              {order.user?.username}
            </p>

          </div>

          <div>

            <p className="text-sm text-gray-500">
              Payment Method
            </p>

            <p className="font-semibold">
              {order.payment?.method}
            </p>

          </div>

          <div>

            <p className="text-sm text-gray-500">
              Payment Status
            </p>

            <p className="font-semibold">
              {order.payment?.status}
            </p>

          </div>

          <div>

            <p className="text-sm text-gray-500">
              Order Status
            </p>

            <p className="font-semibold">
              {order.status}
            </p>

          </div>

        </div>

        {/* PRODUCTS */}
        <div>

          <h2 className="text-xl font-bold mb-4">
            Products
          </h2>

          <div className="space-y-4">

            {order.items?.map((item) => (

              <div
                key={item.id}
                className="flex justify-between border-b pb-3"
              >

                <div>

                  <p className="font-medium">
                    {item.product?.name}
                  </p>

                  <p className="text-sm text-gray-500">
                    Qty: {item.qty}
                  </p>

                </div>

                <p className="font-semibold">

                  Rp {(item.price * item.qty)
                    .toLocaleString("id-ID")}

                </p>

              </div>
            ))}

          </div>

        </div>

        {/* TOTAL */}
        <div className="border-t mt-8 pt-6 flex justify-between text-xl font-bold">

          <span>Total</span>

          <span>

            Rp {order.total
              ?.toLocaleString("id-ID")}

          </span>

        </div>

        {/* BUTTON */}
        <div className="mt-8 flex gap-3 print:hidden">

          <button
            onClick={() => navigate("/")}
            className="bg-gray-200 px-4 py-2 rounded"
          >
            Back Home
          </button>

          <button
            onClick={handleDownload}
            className="bg-black text-white px-4 py-2 rounded"
          >
            Save PDF
          </button>

        </div>

      </div>

    </div>
  );
}