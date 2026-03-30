import React, { useState, useContext } from "react";
import { NavLink, Link } from "react-router-dom";
import { assets } from "../forever-assets/assets/frontend_assets/assets";
import { ShopContext } from "../context/Shop.context.jsx";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const { setShowSearch, getCartCount, token } = useContext(ShopContext);

  const navLinks = [
    { path: "/", name: "Home", end: true },
    { path: "/collection", name: "Collection" },
    { path: "/about", name: "About" },
    { path: "/contact", name: "Contact" },
  ];

  return (
    <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <NavLink to="/">
          <img src={assets.logo} alt="Logo" className="h-10 w-auto" />
        </NavLink>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-8 font-medium">
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                end={link.end}
                className={({ isActive }) =>
                  isActive
                    ? "text-black border-b-2 border-black pb-1"
                    : "text-gray-600 hover:text-black pb-1 transition"
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right Section */}
        <div className="flex items-center gap-6">

          {/* Search */}
          <img
            src={assets.search_icon}
            alt="search"
            className="w-5 h-5 cursor-pointer hover:scale-110 transition"
            onClick={() => setShowSearch(true)}
          />

          {/* PROFILE / LOGIN */}
          <div className="relative">

            {token ? (
              <>
                <img
                  src={assets.profile_icon}
                  alt="profile"
                  className="w-6 h-6 cursor-pointer"
                  onClick={() => setProfileOpen(!profileOpen)}
                />

                {profileOpen && (
                  <div className="absolute right-0 mt-4 w-40 bg-white rounded-md shadow-lg border">

                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm hover:bg-gray-100"
                      onClick={() => setProfileOpen(false)}
                    >
                      My Profile
                    </Link>

                    <Link
                      to="/orders"
                      className="block px-4 py-2 text-sm hover:bg-gray-100"
                      onClick={() => setProfileOpen(false)}
                    >
                      Orders
                    </Link>

                    <Link
                      to="/logout"
                      className="block px-4 py-2 text-sm text-red-500 hover:bg-gray-100"
                      onClick={() => setProfileOpen(false)}
                    >
                      Logout
                    </Link>

                  </div>
                )}
              </>
            ) : (
              <Link to="/login">
                <button className="text-sm font-medium border px-4 py-1 rounded-md hover:bg-black hover:text-white transition">
                  Login
                </button>
              </Link>
            )}

          </div>

          {/* Cart */}
          <Link to="/cart" className="relative w-6 h-6 block">
            <img src={assets.cart_icon} alt="cart" className="w-full h-full" />
            <span className="absolute -top-2 -right-2 text-[10px] bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center">
              {getCartCount()}
            </span>
          </Link>

          {/* Mobile Menu */}
          <img
            src={assets.menu_icon}
            alt="menu"
            className="w-6 h-6 cursor-pointer md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          />

        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md px-6 py-4 space-y-4 font-medium">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.end}
              onClick={() => setMenuOpen(false)}
              className="block text-gray-700 hover:text-black"
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      )}

    </nav>
  );
};

export default Navbar;