import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { assets } from "../forever-assets/assets/frontend_assets/assets";

const Hero = () => {
  return (
    <div className=" bg-gray-100 px-4 py-4">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl px-8 md:px-14 py-10 flex flex-col md:flex-row items-center justify-between overflow-hidden">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-5 max-w-md text-center md:text-left"
        >
          
          {/* Small Tag */}
          <div className="flex items-center justify-center md:justify-start gap-3">
            <span className="w-8 h-[2px] bg-black"></span>
            <p className="text-xs tracking-widest text-gray-500">
              OUR BESTSELLER
            </p>
          </div>

          {/* Heading */}
          <h1 className="text-3xl md:text-5xl font-bold leading-tight text-gray-900">
            Latest <span className="text-black">Arrival</span>
          </h1>

          {/* Button */}
          <div className="mt-3">
            <Link
              to="/collection"
              className="px-5 py-2.5 bg-black text-white rounded-full hover:bg-gray-800 transition duration-300 hover:scale-105 transform inline-block text-sm"
            >
              Shop Now
            </Link>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 60, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1 }}
          className="mt-8 md:mt-0"
        >
          <img
            src={assets.hero_img}
            alt="Hero"
            className="w-72 md:w-100 rounded-xl shadow-md"
          />
        </motion.div>

      </div>
    </div>
  );
};

export default Hero;