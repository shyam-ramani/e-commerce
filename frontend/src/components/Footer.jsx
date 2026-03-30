import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 pt-16 pb-8 px-4 sm:px-8 lg:px-16">

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">
            Forever.
          </h2>
          <p className="text-sm text-gray-400 leading-6">
            Premium fashion and lifestyle products crafted with quality 
            and care. Discover timeless designs made for everyday confidence.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="hover:text-white transition">Home</Link></li>
            <li><Link to="/collection" className="hover:text-white transition">Collection</Link></li>
            <li><Link to="/about" className="hover:text-white transition">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="text-white font-semibold mb-4">Customer Service</h3>
          <ul className="space-y-3 text-sm">
            <li className="hover:text-white transition cursor-pointer">Shipping Policy</li>
            <li className="hover:text-white transition cursor-pointer">Return Policy</li>
            <li className="hover:text-white transition cursor-pointer">Privacy Policy</li>
            <li className="hover:text-white transition cursor-pointer">Terms & Conditions</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact</h3>
          <p className="text-sm text-gray-400">Email: support@forever.com</p>
          <p className="text-sm text-gray-400 mt-2">Phone: +91 00000 43210</p>
          <p className="text-sm text-gray-400 mt-2">Ahmedabad, India</p>
        </div>

      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-800 mt-12 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Forever. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer