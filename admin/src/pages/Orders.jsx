import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const Orders = ({ token }) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [orders, setOrders] = useState([]);

  const fetchOrder = async () => {
    if (!token) return;

    try {
      const response = await axios.get(
        `${backendUrl}/api/order/allorders`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        setOrders(response.data.orders);
        console.log(response.data.orders);
      } else {
        toast.error("Failed to fetch orders");
      }
    } catch (error) {
      console.log("fetchOrder error:", error.message);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [token]);
  const updateStatus = async (orderId, newStatus) => {
    try {
      const response = await axios.put(
        `${backendUrl}/api/order/updateorderstatus/${orderId}`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        toast.success("Order status updated ✅");

        // 🔥 Update UI instantly (no reload)
        setOrders((prev) =>
          prev.map((order) =>
            order._id === orderId
              ? { ...order, status: newStatus }
              : order
          )
        );
      } else {
        toast.error("Failed to update status");
      }
    } catch (error) {
      console.log("updateStatus error:", error.message);
      toast.error("Error updating status");
    }
  };
  // 📅 Format Date
  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // 🎨 Status color
  const getStatusStyle = (status) => {
    if (status === "pending")
      return "bg-yellow-50 text-yellow-600";
    if (status === "delivered")
      return "bg-green-50 text-green-600";
    if (status === "cancelled")
      return "bg-red-50 text-red-600";
    return "bg-gray-100 text-gray-600";
  };

  return (
    <div className="p-6 bg-[#f8f8f8] min-h-screen">

      {/* HEADER */}
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">
        All Orders
      </h2>

      {/* EMPTY */}
      {orders.length === 0 && (
        <div className="text-center text-gray-500 mt-20">
          No orders found
        </div>
      )}

      {/* ORDERS LIST */}
      <div className="space-y-4">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-5 border border-gray-100"
          >
            {/* TOP */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3">

              <div className="text-sm text-gray-500 space-y-1">
                <p>
                  <span className="font-medium text-gray-700">
                    Order ID:
                  </span>{" "}
                  {order._id.slice(-6)}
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
                className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(
                  order.status
                )}`}
              >
                {order.status}
              </span>
            </div>

            {/* ITEMS */}
            <div className="mt-4 space-y-2">
              {order.items.map((item, i) => (
                <div
                  key={i}
                  className="flex justify-between text-sm text-gray-700 border-b pb-2 last:border-none"
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            {/* FOOTER */}
            <div className="flex justify-between items-center mt-4">
              <p className="font-semibold text-gray-900">
                Total: ₹{order.amount}
              </p>

              <select
                value={order.status}
                className="border px-3 py-1 rounded-md text-sm focus:outline-none"
                onChange={(e) => updateStatus(order._id, e.target.value)}
              >
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
                <option value="paid">Paid</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;