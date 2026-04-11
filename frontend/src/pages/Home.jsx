import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="min-h-screen">

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16 md:py-20 dark:from-indigo-800 dark:to-purple-900">
        <div className="container mx-auto px-4 text-center">

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6">
            Welcome to Webtronics
          </h1>

          <p className="text-base sm:text-lg md:text-xl mb-6 md:mb-8 text-indigo-100 max-w-2xl mx-auto">
            Your one-stop shop for premium electronics and accessories
          </p>

          <Link
            to="/products"
            className="inline-block bg-white text-indigo-600 px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg text-base sm:text-lg font-semibold hover:bg-indigo-100 transition-colors"
          >
            Shop Now
          </Link>

        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-12 md:py-16 dark:bg-gray-900 dark:text-white">

        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 md:mb-12">
          Why Choose Us?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">

          <div className="text-center p-4 md:p-6">
            <div className="text-3xl md:text-4xl mb-3 md:mb-4">🚚</div>
            <h3 className="text-lg md:text-xl font-semibold mb-1 md:mb-2">
              Free Shipping
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
              On orders over $50
            </p>
          </div>

          <div className="text-center p-4 md:p-6">
            <div className="text-3xl md:text-4xl mb-3 md:mb-4">🔒</div>
            <h3 className="text-lg md:text-xl font-semibold mb-1 md:mb-2">
              Secure Payment
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
              100% secure transactions
            </p>
          </div>

          <div className="text-center p-4 md:p-6">
            <div className="text-3xl md:text-4xl mb-3 md:mb-4">↩️</div>
            <h3 className="text-lg md:text-xl font-semibold mb-1 md:mb-2">
              Easy Returns
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">
              30-day return policy
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Home;