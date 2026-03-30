import React, { useContext, useState, useEffect } from "react";
import { ShopContext } from "../context/Shop.context.jsx";
import ProductItem from "../components/ProductItem";
import Title from "../components/Title.jsx";
import SearchBar from "../components/SearchBar";

const Collection = () => {
  const { products, searchTerm } = useContext(ShopContext);

  const [showFilters, setShowFilters] = useState(false);
  const [category, setCategory] = useState([]);
  const [type, setType] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [sortOption, setSortOption] = useState("default");
   console.log(products);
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

    // 🔍 Search Filter
    if (searchTerm) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category Filter
    if (category.length > 0) {
      filtered = filtered.filter((product) =>
        category.includes(product.category)
      );
    }

    // Type Filter
    if (type.length > 0) {
      filtered = filtered.filter((product) =>
        type.includes(product.subCategory)
      );
    }

    // Sorting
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

      {/* 🔥 SearchBar only here */}
      <SearchBar />

      {/* Title + Sort */}
   

      <div className="flex flex-col lg:flex-row gap-5">

        {/* Sidebar */}
        <div className="">

          <div className="flex justify-between items-center mb-4 lg:hidden">
            <p
              onClick={() => setShowFilters(!showFilters)}
              className="font-semibold text-lg cursor-pointer"
            >
              Filters
            </p>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="text-sm text-gray-600"
            >
              {showFilters ? "Hide" : "Show"}
            </button>
          </div>

          <div className={`${showFilters ? "block" : "hidden"} lg:block`}>

            {/* Category */}
            <div className="bg-gray-50 p-4 rounded-lg shadow-sm mb-6">
              <p className="font-semibold text-gray-800 mb-3 text-sm">
                Category
              </p>

              <div className="space-y-2 text-sm text-gray-600">
                {["Men", "Women", "Kids"].map((item) => (
                  <label
                    key={item}
                    className="flex items-center gap-2 cursor-pointer bg-white px-3 py-2 rounded-md border border-gray-200 hover:border-black transition"
                  >
                    <input
                      type="checkbox"
                      checked={category.includes(item)}
                      onChange={() => toggleCategory(item)}
                      className="w-4 h-4"
                    />
                    {item}
                  </label>
                ))}
              </div>
            </div>

            {/* Type */}
            <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
              <p className="font-semibold text-gray-800 mb-3 text-sm">
                Type
              </p>

              <div className="space-y-2 text-sm text-gray-600">
                {["Topwear", "Bottomwear", "Winterwear"].map((item) => (
                  <label
                    key={item}
                    className="flex items-center gap-2 cursor-pointer bg-white px-3 py-2 rounded-md border border-gray-200 hover:border-black transition"
                  >
                    <input
                      type="checkbox"
                      checked={type.includes(item)}
                      onChange={() => toggleType(item)}
                      className="w-4 h-4"
                    />
                    {item}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
        

        {/* Products */}
        <div className="lg:w-3/4">
           <div className="flex justify-between items-center mb-8">
        <Title tex1="Our" tex2="Collection" />

        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none"
        >
          <option value="default">Sort By</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
          <option value="newest">Newest</option>
        </select>
      </div>

          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600 text-sm">
              Showing {filteredProducts.length} products
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((item) => (
 <ProductItem
  key={item._id}
  id={item._id}
  image={item.variants?.[0]?.images} // ✅ FIX
  name={item.name}
  price={item.price}
/>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Collection;