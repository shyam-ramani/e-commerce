import React, { useContext, useState } from "react";
import { ShopContext } from "../context/Shop.context.jsx";
import { Form, useNavigate } from "react-router-dom";
import { assets } from "../forever-assets/assets/frontend_assets/assets.js";
import { toast } from "react-toastify";
import axios from "axios";

const PlaceOrder = () => {
  const { navigate, backendUrl, token, cartItems, setCartItems, getCartAmount, products, currency, delivery_fee } =
    useContext(ShopContext);

  const [paymentMethod, setPaymentMethod] = useState("cod");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const getProductById = (id) =>
    products.find((product) => product._id === id);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    try {
      let orderItems = [];

      for (let item in cartItems) {
        for (const size in cartItems[item]) {
          if (cartItems[item][size] > 0) {
            const product = getProductById(item);

            if (product) {
              orderItems.push({
                productId: product._id,
                name: product.name,
                price: product.price,
                size: size,
                category: product.category,
                quantity: cartItems[item][size],
                image: product.image[0], // optional
              });
            }
          }
        }
      }

      // ✅ REAL DATA (not schema)
      const orderData = {
        items: orderItems,
        amount: getCartAmount() + delivery_fee,
        address: formData.address,
        paymentMethod,
        ...formData,
      };
      switch (paymentMethod) {
        case "razorpay":
          const response = await axios.post(`${backendUrl}/api/order/placeorderrazorpay`, orderData, { headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` } });
          if (response.data.success) {
            setCartItems({});
            navigate("/orders");
          } else {
            toast.error("Order failed: " + response.data.message);
          }
          break;
        case "stripe":
          const stripeResponse = await axios.post(`${backendUrl}/api/order/placeorderstripe`, orderData, { headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` } });
          if (stripeResponse.data.success) {
            const { sessionUrl } = stripeResponse.data;
            window.location.replace(sessionUrl);
          } else {
            toast.error("Order failed: " + stripeResponse.data.message);
          }
          break;
        default:
          const codResponse = await axios.post(`${backendUrl}/api/order/placeorderrazorpay`, orderData, { headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` } });
          if (codResponse.data.success) {
            setCartItems({});
            navigate("/orders");
          } else {
            toast.error("Order failed: " + codResponse.data.message);
          }
          break;
      }
    }
    catch (error) {
      console.log(error);
    }

  }
  return (
    <form onSubmit={handlePlaceOrder} className="min-h-screen bg-gray-50 py-20 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-12">

        {/* LEFT SIDE */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-md">
          <h2 className="text-2xl font-bold mb-6">Shipping Address</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <input name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First Name" className="border p-3 rounded-lg" />
            <input name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last Name" className="border p-3 rounded-lg" />
            <input name="email" value={formData.email} onChange={handleChange} placeholder="Email Address" className="border p-3 rounded-lg md:col-span-2" />
            <input name="address" value={formData.address} onChange={handleChange} placeholder="Street Address" className="border p-3 rounded-lg md:col-span-2" />
            <input name="city" value={formData.city} onChange={handleChange} placeholder="City" className="border p-3 rounded-lg" />
            <input name="state" value={formData.state} onChange={handleChange} placeholder="State" className="border p-3 rounded-lg" />
            <input name="zip" value={formData.zip} onChange={handleChange} placeholder="Zip Code" className="border p-3 rounded-lg" />
            <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone Number" className="border p-3 rounded-lg" />
          </div>

          {/* PAYMENT */}
          <div className="mt-6">
            <h2 className="text-lg font-semibold mb-4">Select Payment Method</h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

              <label className={`border rounded-xl p-4 flex justify-center cursor-pointer ${paymentMethod === "razorpay" ? "border-blue-600 bg-blue-50" : ""}`}>
                <input type="radio" hidden checked={paymentMethod === "razorpay"} onChange={() => setPaymentMethod("razorpay")} />
                <img src={assets.razorpay_logo} className="h-8" />
              </label>

              <label className={`border rounded-xl p-4 flex justify-center cursor-pointer ${paymentMethod === "stripe" ? "border-purple-600 bg-purple-50" : ""}`}>
                <input type="radio" hidden checked={paymentMethod === "stripe"} onChange={() => setPaymentMethod("stripe")} />
                <img src={assets.stripe_logo} className="h-8" />
              </label>

              <label className={`border rounded-xl p-4 flex justify-center cursor-pointer ${paymentMethod === "cod" ? "border-green-600 bg-green-50" : ""}`}>
                <input type="radio" hidden checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} />
                <span>Cash on Delivery</span>
              </label>

            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white p-8 rounded-2xl shadow-lg h-fit sticky top-24">
          <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

          {Object.keys(cartItems).map((itemId) => {
            const product = getProductById(itemId);
            if (!product) return null;

            return Object.keys(cartItems[itemId]).map((size) => (
              <div key={itemId + size} className="flex justify-between text-sm">
                <span>{product.name} ({size}) x {cartItems[itemId][size]}</span>
                <span>{currency}{product.price * cartItems[itemId][size]}</span>
              </div>
            ));
          })}

          <hr className="my-4" />

          <div className="flex justify-between">
            <span>Total</span>
            <span>{currency}{getCartAmount() + delivery_fee}</span>
          </div>

          <button
            onClick={handlePlaceOrder}
            className="w-full mt-6 bg-black text-white py-3 rounded-xl"
          >
            Place Order
          </button>
        </div>

      </div>
    </form>
  );
};

export default PlaceOrder;