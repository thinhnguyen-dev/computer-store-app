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
        <div className="mx-24 max-w-8xl px-4 sm:px-6 lg:px-8">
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
      <section className="py-16 border-t border-gray-200">
        <div className="mx-24 max-w-8xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-3xl font-bold text-gray-900">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Free Shipping",
                description: "Nationwide free shipping on all orders",
                icon: <MdLocalShipping className="h-10 w-10" />
              },
              {
                title: "Easy Returns",
                description: "30-day hassle-free return policy",
                icon: <MdAssignmentReturn className="h-10 w-10" />
              },
              {
                title: "Expert Support",
                description: "24/7 customer service available",
                icon: <RiCustomerService2Line className="h-10 w-10" />
              },
              {
                title: "Best Prices",
                description: "Competitive pricing guaranteed",
                icon: <GiPriceTag className="h-10 w-10" />
              },
            ].map((feature) => (
              <div key={feature.title} className="text-center px-5 py-8 border border-gray-200 rounded-lg bg-white shadow-sm">
                <div className="flex justify-center items-center mb-2">
                  {feature.icon}
                  <h3 className="ml-2 text-xl font-semibold text-gray-900">
                    <span className="ml-2">{feature.title}</span>
                  </h3>
                </div>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
