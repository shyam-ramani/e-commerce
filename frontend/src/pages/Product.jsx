import React, { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/Shop.context.jsx";
import { assets } from "../forever-assets/assets/frontend_assets/assets";
import RelatedProduct from "../components/RelatedProduct.jsx";

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addTocart } = useContext(ShopContext);

  const [productData, setProductData] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [backgroundPosition, setBackgroundPosition] = useState("0% 0%");
  const [showZoom, setShowZoom] = useState(false);

  useEffect(() => {
    const product = products.find((p) => p._id === productId);
    if (product) {
      setProductData(product);
      setSelectedImage(product.image?.[0] || null);
      setSelectedSize(""); // FIX: reset size when product changes
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [productId, products]);

  const handleMouseMove = (e) => {
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setBackgroundPosition(`${x}% ${y}%`);
  };

  if (!productData) {
    return <div className="text-center py-20">Loading...</div>;
  }

  const images = productData.image || [];

  return (
    <div>
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-14">

        {/* LEFT */}
        <div className="flex gap-5">

          {/* Thumbnails */}
          <div className="flex flex-col gap-3">
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                onClick={() => setSelectedImage(img)}
                className={`w-16 h-16 object-cover border cursor-pointer 
                ${selectedImage === img ? "border-black" : "border-gray-300"}`}
                alt=""
              />
            ))}
          </div>

          {/* Main Image with Zoom */}
          <div
            className="relative w-full max-w-md h-[500px] border rounded-lg overflow-hidden"
            onMouseEnter={() => setShowZoom(true)}
            onMouseLeave={() => setShowZoom(false)}
            onMouseMove={handleMouseMove}
          >
            {selectedImage && (
              <img
                src={selectedImage}
                alt=""
                className={`w-full h-full object-cover ${
                  showZoom ? "opacity-0" : "opacity-100"
                }`}
              />
            )}

            {showZoom && selectedImage && (
              <div
                className="absolute inset-0 bg-no-repeat bg-cover"
                style={{
                  backgroundImage: `url(${selectedImage})`,
                  backgroundPosition: backgroundPosition,
                  backgroundSize: "200%",
                }}
              />
            )}
          </div>
        </div>

        {/* RIGHT */}
        <div>
          {productData.bestseller && (
            <span className="bg-yellow-400 text-xs px-3 py-1 rounded-full font-semibold">
              Bestseller
            </span>
          )}

          <h1 className="text-3xl font-semibold mt-3">
            {productData.name}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mt-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <img
                key={star}
                src={star <= 4 ? assets.star_icon : assets.star_dull_icon}
                className="w-4"
                alt=""
              />
            ))}
            <span className="text-gray-600 text-sm">(1,245 ratings)</span>
          </div>

          {/* Price */}
          <div className="mt-4">
            <span className="text-3xl font-bold text-red-600">
              {currency}{productData.price}
            </span>
          </div>

          <p className="mt-5 text-gray-700">{productData.description}</p>

          {/* Size Selection */}
          <div className="mt-6">
            <p className="font-semibold mb-2">Select Size</p>
            <div className="flex gap-3 flex-wrap">
              {productData.variants?.map((variant) => (
                <button
                  key={variant.size}
                  onClick={() => setSelectedSize(variant.size)}
                  className={`px-4 py-2 border rounded-md 
                  ${
                    selectedSize === variant.size
                      ? "border-black bg-black text-white"
                      : "border-gray-300"
                  }`}
                >
                  {variant.size}
                </button>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-8">
            <button
              onClick={() => addTocart(productData._id, selectedSize)}
              className="bg-yellow-400 px-8 py-3 rounded-md font-semibold"
            >
              Add to Cart
            </button>

            <button className="bg-orange-500 text-white px-8 py-3 rounded-md font-semibold">
              Buy Now
            </button>
          </div>
        </div>
      </div>

      <RelatedProduct
        category={productData.category}
        subCategory={productData.subCategory}
        currentId={productData._id}
      />
    </div>
  );
};

export default Product;