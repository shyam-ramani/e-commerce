import React from "react";
import { NavLink } from "react-router-dom";
import { assets } from "../assets/admin_assets/assets";

const Sidebar = () => {
  return (
    <div className="w-64 min-h-screen bg-white border-r">

      <div className="flex flex-col gap-2 p-4">

        {/* Add Product */}
        <NavLink
          to="/add"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg ${
              isActive
                ? "bg-blue-500 text-white"
                : "hover:bg-gray-100"
            }`
          }
        >
          <img src={assets.add_icon} alt="" className="w-5 h-5" />
          <p>Add Product</p>
        </NavLink>

        {/* Product List */}
        <NavLink
          to="/list"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg ${
              isActive
                ? "bg-blue-500 text-white"
                : "hover:bg-gray-100"
            }`
          }
        >
          <img src={assets.parcel_icon} alt="" className="w-5 h-5" />
          <p>Product List</p>
        </NavLink>

        {/* Orders */}
        <NavLink
          to="/orders"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg ${
              isActive
                ? "bg-blue-500 text-white"
                : "hover:bg-gray-100"
            }`
          }
        >
          <img src={assets.order_icon} alt="" className="w-5 h-5" />
          <p>Orders</p>
        </NavLink>

      </div>
    </div>
  );
};

export default Sidebar;