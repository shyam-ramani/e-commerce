import React, { useContext } from "react";
import { ShopContext } from "../context/Shop.context.jsx";
import { assets } from "../forever-assets/assets/frontend_assets/assets.js";

const SearchBar = () => {
  const { searchTerm, setSearchTerm, showSearch, setShowSearch } =
    useContext(ShopContext);

  return (
    <div
      className={`fixed left-0 w-full bg-white shadow-md z-40 
      transition-all duration-300 ease-in-out
      ${showSearch ? "top-16 opacity-100" : "-top-40 opacity-0"}`}
    >
      <div className="flex justify-center px-4 sm:px-8 lg:px-16 py-6">
        <div className="relative w-full sm:w-[450px]">

          {/* Input */}
          <input
            type="text"
            placeholder="Search for products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-12 py-3 rounded-full 
            bg-white 
            border border-gray-300 
            shadow-md 
            focus:outline-none focus:ring-2 focus:ring-black 
            transition-all duration-300"
          />

          {/* Search Icon */}
          <img
            src={assets.search_icon}
            alt="Search"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 opacity-60"
          />

          {/* Close Icon */}
          <img
            src={assets.cross_icon}
            alt="Close Search"
            onClick={() => {
              setSearchTerm("");
              setShowSearch(false);
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 
            w-4 h-4 opacity-60 hover:opacity-100 
            cursor-pointer transition"
          />
        </div>
      </div>
    </div>
  );
};

export default SearchBar;