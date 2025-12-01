import { MdAssignmentReturn, MdLocalShipping } from 'react-icons/md';
import ProductGrid from './components/ProductGrid';
import { sampleProducts } from './data/products';
import { RiCustomerService2Line } from 'react-icons/ri';
import { GiPriceTag } from 'react-icons/gi';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-linear-to-br from-blue-600 to-blue-800 py-20 text-white">
        <div className="sm:mx-4 md:mx-8 lg:mx-24 max-w-8xl px-4 sm:px-6 lg:px-8 xl:px-12">
          <h1 className="mb-4 text-4xl font-bold md:text-5xl lg:text-6xl">
            Chào mừng đến với Cửa hàng máy tính Yourstore
          </h1>
          <p className="mb-8 text-xl text-blue-100 md:text-2xl">
            Điểm đến đáng tin cậy của bạn cho máy tính, máy tính xách tay và phụ kiện công nghệ
          </p>
        </div>
      </section>

      {/* Product Grid Section - 12 products in 2 rows of 6 */}
      <ProductGrid
        products={sampleProducts}
        title="Sản phẩm nổi bật"
        showTitle={true}
      />

      {/* Additional Content for Scrolling Test */}
      <section className="py-8 sm:py-12 md:py-16 border-t border-gray-200">
        <div className="sm:mx-4 md:mx-8 lg:mx-24 max-w-8xl px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12">
          <h2 className="mb-6 sm:mb-7 md:mb-8 text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 text-center sm:text-left">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Free Shipping",
                description: "Nationwide free shipping on all orders",
                icon: <MdLocalShipping className="h-8 w-8 sm:h-10 sm:w-10 text-blue-600" />
              },
              {
                title: "Easy Returns",
                description: "30-day hassle-free return policy",
                icon: <MdAssignmentReturn className="h-8 w-8 sm:h-10 sm:w-10 text-blue-600" />
              },
              {
                title: "Expert Support",
                description: "24/7 customer service available",
                icon: <RiCustomerService2Line className="h-8 w-8 sm:h-10 sm:w-10 text-blue-600" />
              },
              {
                title: "Best Prices",
                description: "Competitive pricing guaranteed",
                icon: <GiPriceTag className="h-8 w-8 sm:h-10 sm:w-10 text-blue-600" />
              },
            ].map((feature) => (
              <div key={feature.title} className="text-center px-4 py-6 sm:px-5 sm:py-7 md:py-8 border border-gray-200 rounded-lg bg-white shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row justify-center items-center mb-3 sm:mb-2 gap-2 sm:gap-0">
                  <div className="shrink-0">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 sm:ml-2">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
