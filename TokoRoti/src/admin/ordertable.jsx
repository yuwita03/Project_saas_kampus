import { useEffect, useState } from "react";
import api from "../service/api";
import Admin from "./navbar";
import jsPDF from "jspdf";

export default function Orders({ role, setRole }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const res = await api.get("/orders");
        setOrders(res.data.data);
      } catch (error) {
        console.log(error.response?.data || error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, []);

  async function handleDelete(id) {
    if (!confirm("Delete order?")) return;

    try {
      await api.delete(`/orders/${id}`);

      setOrders((prev) =>
        prev.filter((order) => order.id !== id)
      );
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  }

  function downloadPDF(order) {
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: [80, 200],
    });

    let y = 10;

    doc.setFontSize(14);
    doc.text("TOKO WIBU", 40, y, {
      align: "center",
    });

    y += 8;

    doc.setFontSize(9);
    doc.text(`Order #${order.id}`, 5, y);

    y += 5;
    doc.text(
      `Customer: ${order.user?.name ?? "-"}`,
      5,
      y
    );

    y += 5;
    doc.text(
      `Date: ${new Date(
        order.createdAt
      ).toLocaleDateString("id-ID")}`,
      5,
      y
    );

    y += 5;
    doc.text(
      `Payment: ${order.payment?.method ?? "-"}`,
      5,
      y
    );

    y += 5;
    doc.line(5, y, 75, y);

    y += 7;

    order.items?.forEach((item) => {
      doc.text(
        item.product?.name || "-",
        5,
        y
      );

      y += 4;

      doc.text(
        `${item.qty} x Rp ${item.price.toLocaleString(
          "id-ID"
        )}`,
        8,
        y
      );

      doc.text(
        `Rp ${(item.qty * item.price).toLocaleString(
          "id-ID"
        )}`,
        75,
        y,
        {
          align: "right",
        }
      );

      y += 6;
    });

    doc.line(5, y, 75, y);

    y += 7;

    doc.setFontSize(11);
    doc.text(
      `TOTAL : Rp ${order.total.toLocaleString(
        "id-ID"
      )}`,
      5,
      y
    );

    y += 10;

    doc.setFontSize(9);
    doc.text(
      "Terima kasih telah berbelanja",
      40,
      y,
      {
        align: "center",
      }
    );

    doc.save(`receipt-${order.id}.pdf`);
  }

  return (
    <div className="min-h-screen bg-[#ececec]">
      <Admin role={role} setRole={setRole} />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold mb-6">
          Order History
        </h1>

        {loading ? (
          <div>Loading...</div>
        ) : (
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-4 text-left">
                    ID
                  </th>

                  <th className="p-4 text-left">
                    Customer
                  </th>

                  <th className="p-4 text-left">
                    Products
                  </th>

                  <th className="p-4 text-left">
                    Total
                  </th>

                  <th className="p-4 text-left">
                    Payment
                  </th>

                  <th className="p-4 text-left">
                    Receipt
                  </th>

                  <th className="p-4 text-left">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="p-4 font-bold">
                      #{order.id}
                    </td>

                    <td className="p-4">
                      {order.user?.name ?? "-"}
                    </td>

                    <td className="p-4">
                      <div className="space-y-1">
                        {order.items?.map((item) => (
                          <p
                            key={item.id}
                            className="text-sm"
                          >
                            {item.product?.name} x{" "}
                            {item.qty}
                          </p>
                        ))}
                      </div>
                    </td>

                    <td className="p-4 font-bold">
                      Rp{" "}
                      {order.total?.toLocaleString(
                        "id-ID"
                      )}
                    </td>

                    <td className="p-4 text-gray-500">
                      {order.payment?.method ??
                        "-"}
                    </td>

                    <td className="p-4">
                      <button
                        onClick={() =>
                          downloadPDF(order)
                        }
                        className="px-3 py-1.5 rounded-xl bg-green-600 text-white text-xs font-bold hover:opacity-90 cursor-pointer"
                      >
                        Download Receipt
                      </button>
                    </td>

                    <td className="p-4">
                      <button
                        onClick={() =>
                          handleDelete(order.id)
                        }
                        className="px-3 py-1.5 rounded-xl border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white text-xs font-bold transition cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {orders.length === 0 && (
              <div className="p-8 text-center text-gray-400">
                No orders found
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}