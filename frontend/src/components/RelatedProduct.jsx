import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/Shop.context.jsx";
import ProductItem from "./ProductItem";

const RelatedProduct = ({ category, subCategory, currentId }) => {
  const { products } = useContext(ShopContext);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    const related = products
      .filter(
        (product) =>
          product.category === category &&
          product.subCategory === subCategory &&
          product._id !== currentId
      )
      .slice(0, 4);

    setRelatedProducts(related);
  }, [category, subCategory, products, currentId]);

  if (!relatedProducts.length) return null;

  return (
    <div className="mt-24 w-full px-12">

      <h2 className="text-3xl font-bold mb-10 text-center">
        Related Products
      </h2>

      <div className="grid grid-cols-4 gap-12">
        {relatedProducts.map((item) => (
          <div
            key={item._id}
            className="hover:scale-105 transition duration-300"
          >
            <ProductItem
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RelatedProduct;