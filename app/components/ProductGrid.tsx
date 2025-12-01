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
      className="py-8"
      aria-labelledby={showTitle ? 'product-grid-title' : undefined}
    >
      <div className="mx-24 max-w-8xl px-4 sm:px-6 lg:px-8">
        {showTitle && (
          <h2
            id="product-grid-title"
            className="mb-6 text-2xl font-bold text-gray-900 md:text-3xl"
          >
            {title}
          </h2>
        )}
        <div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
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

