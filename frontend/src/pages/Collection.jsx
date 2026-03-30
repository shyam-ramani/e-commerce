import React, { useContext, useState, useEffect } from "react";
import { ShopContext } from "../context/Shop.context.jsx";
import ProductItem from "../components/ProductItem";
import SearchBar from "../components/SearchBar";

const Collection = () => {
  const { products, searchTerm } = useContext(ShopContext);

  const [category, setCategory] = useState([]);
  const [type, setType] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [sortOption, setSortOption] = useState("default");

  const toggleCategory = (value) => {
    setCategory((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const toggleType = (value) => {
    setType((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  useEffect(() => {
    let filtered = [...products];

    if (searchTerm) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (category.length > 0) {
      filtered = filtered.filter((product) =>
        category.includes(product.category)
      );
    }

    if (type.length > 0) {
      filtered = filtered.filter((product) =>
        type.includes(product.subCategory)
      );
    }

    if (sortOption === "low-high") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortOption === "high-low") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortOption === "newest") {
      filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    }

    setFilteredProducts(filtered);
  }, [products, category, type, sortOption, searchTerm]);

  return (
    <div className="px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto my-20">

      {/* 🔥 HERO SECTION */}
      <div className="mb-10">
        <div className="bg-black text-white rounded-2xl p-6 sm:p-10 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-lg">
          
          <div>
            <h1 className="text-2xl sm:text-4xl font-semibold tracking-wide">
              Discover Premium Collection
            </h1>
            <p className="text-gray-300 mt-2 text-sm">
              Luxury styles curated for you ✨
            </p>
          </div>

          <div className="w-full sm:w-[300px]">
            <SearchBar />
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">

        {/* 🔥 FILTER SIDEBAR */}
        <div className="lg:w-1/4 space-y-6">

          {/* Category */}
          <div className="bg-white/60 backdrop-blur-lg p-4 rounded-xl shadow-lg border">
            <p className="font-semibold mb-3 text-sm text-gray-800">Category</p>

            {["Men", "Women", "Kids"].map((item) => (
              <label key={item} className="flex items-center gap-2 mb-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={category.includes(item)}
                  onChange={() => toggleCategory(item)}
                />
                {item}
              </label>
            ))}
          </div>

          {/* Type */}
          <div className="bg-white/60 backdrop-blur-lg p-4 rounded-xl shadow-lg border">
            <p className="font-semibold mb-3 text-sm text-gray-800">Type</p>

            {["Topwear", "Bottomwear", "Winterwear"].map((item) => (
              <label key={item} className="flex items-center gap-2 mb-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={type.includes(item)}
                  onChange={() => toggleType(item)}
                />
                {item}
              </label>
            ))}
          </div>

        </div>

        {/* 🔥 PRODUCTS */}
        <div className="lg:w-3/4">

          {/* SORT BUTTONS */}
          <div className="flex flex-wrap gap-2 mb-6">
            {["default", "low-high", "high-low", "newest"].map((opt) => (
              <button
                key={opt}
                onClick={() => setSortOption(opt)}
                className={`px-4 py-1 rounded-full text-sm transition ${
                  sortOption === opt
                    ? "bg-black text-white"
                    : "bg-white border text-gray-600 hover:bg-black hover:text-white"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {/* COUNT */}
          <p className="text-gray-500 text-sm mb-6">
            Showing {filteredProducts.length} products
          </p>

          {/* GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((item) => (
              <div
                key={item._id}
                className="relative group transform hover:-translate-y-2 transition duration-300"
              >
                {/* PRODUCT */}
                <ProductItem
                  id={item._id}
                  image={item.variants?.[0]?.images}
                  name={item.name}
                  price={item.price}
                />

                {/* 🔥 QUICK VIEW BUTTON */}
                <button className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black text-white px-4 py-1 text-xs rounded-full opacity-0 group-hover:opacity-100 transition">
                  Quick View
                </button>

                {/* 🔥 BADGE */}
                <span className="absolute top-2 left-2 text-xs bg-[#C9A96E] text-white px-2 py-1 rounded">
                  Trending
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Collection;