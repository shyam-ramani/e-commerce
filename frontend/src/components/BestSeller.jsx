import React, { useEffect, useContext } from 'react'
import { ShopContext } from '../context/Shop.context'
import ProductItem from './ProductItem'
import Title from './Title'

const BestSeller = () => {
  const { products } = useContext(ShopContext)
  const [bestSellers, setBestSellers] = React.useState([]);
 useEffect(() => {
  const bestSellers = products.filter((item) => item.bestseller === true)
  setBestSellers(bestSellers)
 },[products])

  return (
    <section className="my-20 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto">

      {/* Section Title */}
      <Title tex1="Best" tex2="Sellers" />

      <p className="text-gray-500 text-center mt-4 mb-12 max-w-2xl mx-auto">
        Our most loved and trending products, chosen by customers just like you.
      </p>

      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
        {bestSellers.map((item) => (
          <ProductItem
            key={item._id}
            id={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>

    </section>
  )
}

export default BestSeller