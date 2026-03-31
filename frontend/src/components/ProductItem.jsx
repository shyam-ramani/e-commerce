import React from 'react'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { ShopContext } from '../context/Shop.context.jsx'

const ProductItem = ({ id, image, name, price }) => {
  const { currency } = useContext(ShopContext);
  const imageUrl = Array.isArray(image) ? image[0] : image; // ✅ FIX
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  return (
    <Link
      to={`/product/${id}`}
      className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
    >
      {/* Image */}

      <div className="aspect-[5/5] overflow-hidden">
        <img
          src={
            imageUrl?.startsWith("http")
              ? imageUrl
              : `${backendUrl}/${imageUrl}`
          }
          alt={name}
        />
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="text-base sm:text-small font-semibold text-gray-800 group-hover:text-black transition-colors">
          {name}
        </h3>

        <p className="text-gray-600 mt-3 font-medium">
          {currency}{price}
        </p>
      </div>
    </Link>
  );
};

export default ProductItem