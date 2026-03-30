import React, { useEffect } from 'react'
import { useContext } from 'react'
import { ShopContext } from '../context/Shop.context'
import Title from './Title'
import ProductItem from './ProductItem'

const LatestCollection = () => {
  const { products } = useContext(ShopContext)
 const [latestProducts, setLatestProducts] = React.useState([]);
  useEffect(() => {
    const latestProducts = products.slice(0, 10)
    setLatestProducts(latestProducts)
  }, [products])

  return (
    <div className='my-16 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto'>

      <Title tex1="Latest" tex2="Collection" />

      <p className='text-gray-500 text-center mt-4 mb-12'>
        Discover our latest collection of products
      </p>

      <div className='grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-8'>
        {latestProducts.map((item) => (
          <ProductItem
            key={item._id}
            id={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>

    </div>
  )
}

export default LatestCollection