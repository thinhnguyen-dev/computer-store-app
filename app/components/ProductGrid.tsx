import ProductCard, { Product } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  title?: string;
  showTitle?: boolean;
}

export default function ProductGrid({
  products,
  title = 'Sản phẩm',
  showTitle = true,
}: ProductGridProps) {
  return (
    <section
      className="py-4 sm:py-6 md:py-8 lg:py-10"
      aria-labelledby={showTitle ? 'product-grid-title' : undefined}
    >
      <div className="sm:mx-4 md:mx-8 lg:mx-24 max-w-8xl px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12">
        {showTitle && (
          <h2
            id="product-grid-title"
            className="mb-4 sm:mb-5 md:mb-6 text-xl sm:text-2xl md:text-3xl font-bold text-gray-900"
          >
            {title}
          </h2>
        )}
        <div
          className="grid grid-cols-1 gap-3 sm:gap-4 md:gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6"
          role="list"
          aria-label="Product listings"
        >
          {products.map((product) => (
            <div key={product.id} role="listitem">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

