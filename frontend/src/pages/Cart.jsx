import React, { useContext } from "react";
import { ShopContext } from "../context/Shop.context.jsx";
import { assets } from "../forever-assets/assets/frontend_assets/assets";

const Cart = () => {
  const {
    cartItems,
    products,
    currency,
    delivery_fee,
    updateCartQuantity,
    navigate,
  } = useContext(ShopContext);

  const getProductById = (id) =>
    products.find((product) => product._id === id);

  const getTotalAmount = () => {
    let total = 0;
    for (let itemId in cartItems) {
      const product = getProductById(itemId);
      if (!product) continue; // FIX: skip stale/deleted products

      for (let size in cartItems[itemId]) {
        total += product.price * cartItems[itemId][size];
      }
    }
    return total;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-12 text-center">
          Your Shopping Cart 🛒
        </h1>

        {Object.keys(cartItems).length === 0 ? (
          <div className="text-center text-gray-500 text-lg">
            Your cart feels lonely 😢
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-12">
            {/* CART ITEMS */}
            <div className="lg:col-span-2 space-y-8">
              {Object.keys(cartItems).map((itemId) => {
                const product = getProductById(itemId);
                if (!product) return null; // FIX: guard against missing products

                return Object.keys(cartItems[itemId]).map((size) => {
                  const quantity = cartItems[itemId][size];
                  if (!quantity) return null; // FIX: skip zero-quantity entries

                  return (
                    <div
                      key={itemId + size}
                      className="flex gap-6 bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300"
                    >
                      <img
                        src={product.image[0]}
                        alt={product.name}
                        className="w-32 h-32 object-cover rounded-xl"
                      />

                      <div className="flex-1">
                        <h2 className="text-xl font-semibold">
                          {product.name}
                        </h2>

                        <p className="text-gray-500 text-sm mt-1">
                          Size: {size}
                        </p>

                        <p className="text-2xl font-bold text-red-500 mt-3">
                          {currency}{product.price}
                        </p>

                        {/* QUANTITY CONTROLS */}
                        <div className="flex items-center gap-4 mt-4">
                          <button
                            onClick={() =>
                              updateCartQuantity(itemId, size, -1)
                            }
                            disabled={quantity <= 1}
                            className="w-9 h-9 bg-gray-200 rounded-full 
                                       flex items-center justify-center 
                                       hover:bg-gray-300 disabled:opacity-40"
                          >
                            -
                          </button>

                          <span className="font-semibold text-lg w-6 text-center">
                            {quantity}
                          </span>

                          <button
                            onClick={() =>
                              updateCartQuantity(itemId, size, 1)
                            }
                            className="w-9 h-9 bg-gray-200 rounded-full 
                                       flex items-center justify-center 
                                       hover:bg-gray-300"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      {/* SUBTOTAL + REMOVE */}
                      <div className="text-right">
                        <p className="font-semibold text-lg">
                          {currency}
                          {product.price * quantity}
                        </p>

                        <img
                          src={assets.bin_icon}
                          alt="remove"
                          onClick={() =>
                            updateCartQuantity(itemId, size, -quantity)
                          }
                          className="w-5 mt-6 cursor-pointer hover:scale-110 transition"
                        />
                      </div>
                    </div>
                  );
                });
              })}
            </div>

            {/* ORDER SUMMARY */}
            <div className="bg-white p-8 rounded-2xl shadow-lg h-fit sticky top-24">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

              <div className="flex justify-between mb-4 text-gray-600">
                <span>Subtotal</span>
                <span>{currency}{getTotalAmount()}</span>
              </div>

              <div className="flex justify-between mb-4 text-gray-600">
                <span>Delivery Fee</span>
                <span>{currency}{delivery_fee}</span>
              </div>

              <hr className="my-4" />

              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span>
                  {currency}{getTotalAmount() + delivery_fee}
                </span>
              </div>

              <button
                onClick={() => navigate("/place-order")}
                className="w-full mt-8 bg-black text-white py-4 rounded-xl hover:bg-gray-800 transition text-lg"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;