import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { ShopContext } from "../context/Shop.context.jsx";
import Title from "../components/Title.jsx";

const Orders = () => {
  const { backendUrl, token, currency } = useContext(ShopContext);

  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // 🔄 Fetch Orders
  const handlerGetOrders = async () => {
    try {
      if (!token) return;

      const { data } = await axios.get(
        `${backendUrl}/api/order/userorders`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data.success) {
        setOrders(data.orders);
      }
    } catch (error) {
      console.log("getOrders error:", error.message);
    }
  };

  // 🔥 REAL-TIME (Polling)
  useEffect(() => {
    if (!token) return;

    handlerGetOrders(); // first load

    const interval = setInterval(() => {
      handlerGetOrders(); // auto update every 5 sec
    }, 5000);

    return () => clearInterval(interval);
  }, [token]);

  // 📅 Format Date
  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const steps = ["pending", "processing", "shipped", "delivered"];

  return (
    <div className="min-h-screen bg-[#f8f8f8] py-20 px-6">
      <div className="max-w-5xl mx-auto">

        {/* TITLE */}
        <Title tex1="My" tex2="Orders" />

        {/* EMPTY */}
        {orders.length === 0 && (
          <div className="text-center mt-20 text-gray-500 text-lg">
            No orders yet 🛒
          </div>
        )}

        {/* ORDERS */}
        <div className="space-y-8 mt-10">
          {orders.map((order, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 p-6 border border-gray-100"
            >
              {/* HEADER */}
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-5">
                
                <div className="text-sm text-gray-500 space-y-1">
                  <p>
                    <span className="font-medium text-gray-700">
                      Order ID:
                    </span>{" "}
                    {order._id?.slice(-6)}
                  </p>

                  <p>
                    <span className="font-medium text-gray-700">
                      Date:
                    </span>{" "}
                    {formatDate(order.date)}
                  </p>

                  <p>
                    <span className="font-medium text-gray-700">
                      Payment:
                    </span>{" "}
                    {order.paymentMethod}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 text-sm rounded-full font-medium ${
                    order.status === "pending"
                      ? "bg-yellow-50 text-yellow-600"
                      : order.status === "processing"
                      ? "bg-blue-50 text-blue-600"
                      : order.status === "shipped"
                      ? "bg-purple-50 text-purple-600"
                      : order.status === "delivered"
                      ? "bg-green-50 text-green-600"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {order.status}
                </span>
              </div>

              {/* ITEMS */}
              <div className="space-y-4">
                {order.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between border-b pb-4 last:border-none"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt=""
                        className="w-16 h-16 object-cover rounded-lg border"
                      />

                      <div>
                        <p className="font-medium text-gray-800">
                          {item.name}
                        </p>

                        <p className="text-sm text-gray-400">
                          Qty: {item.quantity} | Size: {item.size}
                        </p>
                      </div>
                    </div>

                    <p className="font-semibold text-gray-800">
                      {currency} {item.price * item.quantity}
                    </p>
                  </div>
                ))}
              </div>

              {/* FOOTER */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-6 gap-3">
                <p className="text-lg font-semibold text-gray-900">
                  Total: {currency} {order.amount}
                </p>

                <button
                  onClick={() => setSelectedOrder(order)}
                  className="px-5 py-2 rounded-full border border-gray-300 hover:bg-black hover:text-white transition-all duration-300 text-sm"
                >
                  Track Order
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🔥 TRACKING MODAL */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-[90%] max-w-md">

            <h3 className="text-lg font-semibold mb-4 text-center">
              Order Tracking
            </h3>

            <div className="space-y-4">
              {steps.map((step, i) => {
                const currentIndex = steps.indexOf(selectedOrder.status);
                const stepIndex = steps.indexOf(step);

                return (
                  <div key={i} className="flex items-center gap-3">
                    <div
                      className={`w-4 h-4 rounded-full ${
                        stepIndex <= currentIndex
                          ? "bg-green-500"
                          : "bg-gray-300"
                      }`}
                    ></div>

                    <p
                      className={`text-sm ${
                        stepIndex <= currentIndex
                          ? "text-green-600 font-medium"
                          : "text-gray-400"
                      }`}
                    >
                      {step.charAt(0).toUpperCase() + step.slice(1)}
                    </p>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => setSelectedOrder(null)}
              className="mt-6 w-full bg-black text-white py-2 rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;