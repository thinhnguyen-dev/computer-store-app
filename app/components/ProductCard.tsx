import Image from 'next/image';
import Link from 'next/link';
import { IoMdCheckmark } from 'react-icons/io';
import { IoCartOutline } from 'react-icons/io5';

export interface Product {
  id: string;
  name: string;
  code: string;
  image: string;
  originalPrice: number;
  discountedPrice: number;
  discountPercentage: number;
  rating: number;
  reviewCount: number;
  promotionCount: number;
  inStock: boolean;
  slug: string;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN').format(price);
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <svg
            key={i}
            className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-yellow-400 shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <svg
            key={i}
            className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-yellow-400 shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={`half-${product.id}-${i}`}>
                <stop offset="50%" stopColor="currentColor" />
                <stop offset="50%" stopColor="transparent" stopOpacity="1" />
              </linearGradient>
            </defs>
            <path
              fill={`url(#half-${product.id}-${i})`}
              d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
            />
          </svg>
        );
      } else {
        stars.push(
          <svg
            key={i}
            className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-300 shrink-0"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        );
      }
    }
    return stars;
  };

  return (
    <article
      className={`group relative flex flex-col rounded-lg border border-gray-200 bg-white p-3 sm:p-4 md:p-4 shadow-sm transition-all ${
        product.inStock ? 'hover:shadow-lg' : 'opacity-60'
      }`}
      itemScope
      itemType="https://schema.org/Product"
      aria-label={product.inStock ? undefined : `${product.name} - Out of Stock`}
    >
      {/* Product Image */}
      <Link
        href={`/products/${product.slug}`}
        className={`mb-2 sm:mb-3 block aspect-square w-full overflow-hidden rounded-lg bg-gray-100 ${
          !product.inStock ? 'pointer-events-none' : ''
        }`}
        aria-label={`View details for ${product.name}`}
        aria-disabled={!product.inStock}
      >
        <div
          className={`relative h-full w-full transition-transform duration-300 ${
            product.inStock ? 'group-hover:scale-105' : ''
          }`}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className={`object-contain p-1.5 sm:p-2 ${!product.inStock ? 'grayscale' : ''}`}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 16.666vw"
            itemProp="image"
            unoptimized
          />
        </div>
      </Link>

      {/* Product Name */}
      <h3 className="mb-1.5 sm:mb-2 min-h-12 text-xs sm:text-sm md:text-sm font-semibold text-gray-900 leading-tight">
        <Link
          href={`/products/${product.slug}`}
          className={`line-clamp-2 ${product.inStock ? 'hover:text-blue-600' : 'text-gray-500'}`}
          itemProp="name"
          aria-disabled={!product.inStock}
        >
          {product.name}
        </Link>
      </h3>

      {/* Rating */}
      {product.reviewCount > 0 ? (
        <div className="mb-1.5 sm:mb-2 flex items-center gap-1">
          <div className="flex items-center" aria-label={`Rating: ${product.rating} out of 5 stars`}>
            {renderStars(product.rating)}
          </div>
          <span className="ml-0.5 sm:ml-1 text-[10px] sm:text-xs text-gray-500">
            ({product.reviewCount} đánh giá)
          </span>
        </div>
      ) : (
        <div className="mb-1.5 sm:mb-2 flex items-center gap-1">
          <div className="flex items-center" aria-label="No ratings yet">
            {renderStars(0)}
          </div>
          <span className="ml-0.5 sm:ml-1 text-[10px] sm:text-xs text-gray-500">
            (0 đánh giá)
          </span>
        </div>
      )}

      {/* Product Code */}
      <p className="mb-1.5 sm:mb-2 text-[10px] sm:text-xs text-gray-500">
        Mã SP: <span className="font-medium">{product.code}</span>
      </p>

      {/* Pricing */}
      <div className="mb-2 sm:mb-3 flex items-baseline gap-1.5 sm:gap-2 flex-wrap">
        {product.discountPercentage > 0 && (
          <>
            <span className="text-xs sm:text-sm text-gray-500 line-through" itemProp="offers" itemScope itemType="https://schema.org/Offer">
              <span itemProp="price">{formatPrice(product.originalPrice)}</span>
              <span itemProp="priceCurrency" content="VND"> ₫</span>
            </span>
            <span className="rounded bg-red-100 px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-semibold text-red-600">
              -{product.discountPercentage}%
            </span>
          </>
        )}
      </div>
      <div className="mb-2 sm:mb-3">
        <span className="text-base sm:text-lg font-bold text-red-600" itemProp="offers" itemScope itemType="https://schema.org/Offer">
          <span itemProp="price">{formatPrice(product.discountedPrice)}</span>
          <span itemProp="priceCurrency" content="VND"> ₫</span>
        </span>
      </div>

      {/* Promotions */}
      {product.promotionCount > 0 && (
        <div className="mb-2 sm:mb-3">
          <span className="text-[10px] sm:text-xs text-blue-600">
            {product.promotionCount} khuyến mại
          </span>
        </div>
      )}

      {/* Actions */}
      <div className="mt-auto flex items-center gap-1.5 sm:gap-2 border-t border-gray-100 pt-2.5 sm:pt-3">
        {product.inStock ? (
          <>
            <button
              type="button"
              className="hover:cursor-pointer flex items-center justify-center flex-1 rounded bg-blue-600 px-2 sm:px-3 py-2.5 sm:py-2 text-[11px] sm:text-xs font-medium text-white transition-colors hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 touch-manipulation min-h-[44px]"
              aria-label={`Add ${product.name} to cart`}
            >
              <IoCartOutline className="h-4 w-4 sm:h-4 sm:w-4 shrink-0" />
              <span className="ml-1 sm:ml-1.5">Giỏ hàng</span>
            </button>
            <button
              type="button"
              className="hover:cursor-pointer flex items-center justify-center flex-1 rounded bg-red-600 px-2 sm:px-3 py-2.5 sm:py-2 text-[11px] sm:text-xs font-medium text-white transition-colors hover:bg-red-700 active:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 touch-manipulation min-h-[44px]"
              aria-label={`Order ${product.name}`}
            >
              <IoMdCheckmark className="h-4 w-4 sm:h-4 sm:w-4 shrink-0" />
              <span className="ml-1 sm:ml-1.5">Mua ngay</span>
            </button>
          </>
        ) : (
          <button
            type="button"
            disabled
            className="flex w-full items-center justify-center rounded bg-gray-400 px-3 py-2.5 sm:py-2 text-[11px] sm:text-xs font-medium text-white cursor-not-allowed touch-manipulation min-h-[44px]"
            aria-label={`${product.name} is out of stock`}
            aria-disabled="true"
          >
            <span>Hết hàng</span>
          </button>
        )}
      </div>

      {/* Stock Status */}
      <div className="absolute right-2 sm:right-3 md:right-4 top-2 sm:top-3 md:top-4 z-20">
        {product.inStock ? (
          <span className="rounded-full bg-green-100 px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium text-green-800">
            Còn hàng
          </span>
        ) : (
          <span className="rounded-full bg-red-100 px-1.5 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium text-red-800">
            Hết hàng
          </span>
        )}
      </div>

      {/* Schema.org structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.name,
            image: product.image,
            sku: product.code,
            offers: {
              '@type': 'Offer',
              price: product.discountedPrice,
              priceCurrency: 'VND',
              availability: product.inStock
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock',
            },
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: product.rating,
              reviewCount: product.reviewCount,
            },
          }),
        }}
      />
    </article>
  );
}

