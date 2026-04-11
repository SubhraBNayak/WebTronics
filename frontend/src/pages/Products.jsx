import { useEffect, useState } from 'react'
import useProductStore from '../store/productStore'
import ProductCard from '../components/ProductCard'

function Products() {
  const { products, isLoading, fetchProducts } = useProductStore()
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchProducts()
  }, [])

  const productList = Array.isArray(products)
    ? products
    : Array.isArray(products?.products)
    ? products.products
    : []

  const filteredProducts = productList.filter(product =>
    product?.name?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin h-10 w-10 border-4 border-indigo-500 border-t-transparent rounded-full"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

          <h1 className="text-2xl sm:text-3xl font-bold dark:text-white">
            Products
          </h1>

          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:w-72 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-900 dark:border-gray-700 dark:text-white"
          />
        </div>

        {/* Empty state */}
        {filteredProducts.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center mt-10">
            No products found
          </p>
        ) : (
          <div className="
            grid 
            grid-cols-1 
            sm:grid-cols-2 
            md:grid-cols-3 
            lg:grid-cols-4 
            xl:grid-cols-5 
            gap-4 sm:gap-6
          ">
            {filteredProducts.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default Products