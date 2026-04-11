import useCartStore from '../store/cartStore'
import {Link} from 'react-router-dom'

function ProductCard({ product }) {
  const { addToCart } = useCartStore()
  if (!product) return null

  return (
    <div className='border-4 rounded-2xl border-gray-300 p-3 dark:bg-gray-600'>

    <Link to = {`/product/${product._id}`}>
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover"
        />

      <div className="p-4">
        <h2 className="font-semibold text-lg">{product.name}</h2>

        <p className="text-sm text-gray-600 mt-1">
          {product.description}
        </p>

        <div className="flex justify-between items-center mt-3">
          <span className="text-blue-600 font-bold">
            ${product.price}
          </span>

          <div className="text-sm text-gray-500">
            {product.rating}
          </div>
        </div>
      </div>
    </div>
  </Link>
  <div className=''>
  <button
          onClick={() => addToCart(product)}
          className="mt-4 w-full bg-indigo-600 text-white py-2 rounded"
        >
          Add to Cart
  </button>
  
  </div>
  </div>
  )
}

export default ProductCard