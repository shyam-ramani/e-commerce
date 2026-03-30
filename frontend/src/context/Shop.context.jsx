import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export const ShopContext = React.createContext();

const backendUrl = import.meta.env.VITE_BACKEND_URL;

const ShopContextProvider = ({ children }) => {
  const currency = "$";
  const delivery_fee = 10;

  const [searchTerm, setSearchTerm] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [cartItems, setCartItems] = useState({});
  const [products, setProducts] = useState([]);
  const [token, setToken] = useState(
    localStorage.getItem("token") || ""
  );

  const navigate = useNavigate();

  // SET AUTH HEADER
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      localStorage.setItem("token", token);
    } else {
      delete axios.defaults.headers.common["Authorization"];
      localStorage.removeItem("token");
      setCartItems({});
    }
  }, [token]);

  // FETCH PRODUCTS
  const fetchProducts = async () => {
    try {
      const res = await axios.get(backendUrl + "/api/products/list");
      setProducts(res.data.products || []);
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // FETCH CART
  const fetchCart = async () => {
    try {
      const res = await axios.get(backendUrl + "/api/cart/mycart", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.data.success) {
        setCartItems(res.data.cart || {});
      }
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  useEffect(() => {
    if (token) {
      fetchCart();
    }
  }, [token]);

  // ADD TO CART
  const addTocart = async (itemId, size) => {
    if (!token) {
      toast.error("Login first");
      navigate("/login");
      return;
    }

    if (!size) {
      toast.error("Select size");
      return;
    }

    // Optimistic UI update
    setCartItems((prev) => {
      const updated = structuredClone(prev);
      if (!updated[itemId]) updated[itemId] = {};
      if (!updated[itemId][size]) updated[itemId][size] = 0;
      updated[itemId][size] += 1;
      return updated;
    });

    try {
      await axios.post(
        backendUrl + "/api/cart/add",
        {
          productId: itemId,
          size,
          quantity: 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (error) {
      console.log(error);
      toast.error("Failed to add item");
      fetchCart(); // rollback on failure
    }
  };

  // UPDATE CART
  const updateCartQuantity = async (itemId, size, change) => {
    // Guard: item must exist in cart
    if (!cartItems[itemId] || cartItems[itemId][size] === undefined) {
      console.log("Item not in cart");
      return;
    }

    const currentQty = cartItems[itemId][size];
    const newQuantity = currentQty + change;

    // Optimistic update
    setCartItems((prev) => {
      const updated = structuredClone(prev);

      if (newQuantity <= 0) {
        delete updated[itemId][size];
        if (Object.keys(updated[itemId]).length === 0) {
          delete updated[itemId];
        }
      } else {
        updated[itemId][size] = newQuantity;
      }

      return updated;
    });

    try {
      await axios.post(backendUrl + "/api/cart/update", {
        productId: itemId,
        size,
        quantity: newQuantity,
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    } catch (error) {
      console.log("Update error:", error.response?.data);
      toast.error(error.response?.data?.message || "Update failed");
      fetchCart(); // rollback on failure
    }
  };

  // TOTAL COUNT
  const getCartCount = () => {
    let count = 0;
    for (let itemId in cartItems) {
      for (let size in cartItems[itemId]) {
        count += cartItems[itemId][size];
      }
    }
    return count;
  };

  // TOTAL AMOUNT (safe version exposed to context)
  const getCartAmount = () => {
    let total = 0;
    for (let itemId in cartItems) {
      const product = products.find((p) => p._id === itemId);
      if (!product) continue;
      for (let size in cartItems[itemId]) {
        total += product.price * cartItems[itemId][size];
      }
    }
    return total;
  };

  const value = {
    products,
    currency,
    delivery_fee,
    searchTerm,
    setSearchTerm,
    showSearch,
    setShowSearch,
    cartItems,
    setCartItems,
    addTocart,
    updateCartQuantity,
    getCartCount,
    getCartAmount,
    navigate,
    token,
    setToken,
    backendUrl,
    toast,
    fetchCart,
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;