import { Link } from 'react-router-dom'
import useCartStore from '../store/cartStore'
import CartItem from '../components/CartItem'

function Cart() {
  const { items, getTotal } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center dark:bg-black min-h-screen">
        <h1 className="text-2xl sm:text-3xl font-bold mb-4 dark:text-white">
          Your Cart is Empty
        </h1>
        <p className="text-gray-600 mb-8 dark:text-gray-300 text-sm sm:text-base">
          Looks like you haven't added any items yet.
        </p>
        <Link
          to="/products"
          className="inline-block bg-indigo-600 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg hover:bg-indigo-700"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="dark:bg-black min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">

        <h1 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 dark:text-white">
          Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">

          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map(item => (
              <CartItem key={item._id} item={item} />
            ))}
          </div>

          {/* Summary */}
          <div className="bg-white dark:bg-gray-900 p-5 sm:p-6 rounded-lg shadow h-fit">

            <h2 className="text-lg sm:text-xl font-bold mb-4 dark:text-white">
              Order Summary
            </h2>

            <div className="flex justify-between mb-2 text-sm sm:text-base dark:text-gray-300">
              <span>Subtotal</span>
              <span>${getTotal().toFixed(2)}</span>
            </div>

            <div className="flex justify-between mb-2 text-sm sm:text-base dark:text-gray-300">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <hr className="my-4 border-gray-300 dark:border-gray-700" />

            <div className="flex justify-between text-lg sm:text-xl font-bold dark:text-white">
              <span>Total</span>
              <span>${getTotal().toFixed(2)}</span>
            </div>

            <Link
              to="/checkout"
              className="block mt-6 w-full bg-indigo-600 text-white py-2.5 sm:py-3 rounded-lg text-center hover:bg-indigo-700"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart