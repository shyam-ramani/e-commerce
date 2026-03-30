import React from "react";
import { assets } from "../assets/admin_assets/assets";

const Navbar = ({ setToken }) => {
  return (
    <div className="w-full flex items-center justify-between px-10 py-5 bg-white shadow-md border-b">
      
      {/* Logo */}
      <img
        src={assets.logo}
        alt="Logo"
        className="h-14 cursor-pointer"
      />

      {/* Logout Button */}
      <button onClick={() => setToken("")} className="px-6 py-3 bg-red-500 text-white text-lg rounded-md hover:bg-red-600 transition">
        Logout
      </button>

    </div>
  );
};

export default Navbar;