'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import NavLink from './NavLink';
import {
  CheckmarkIcon,
  FlashIcon,
  PhoneIcon,
  ReturnIcon,
  ShippingIcon,
  ROGBadge,
} from './NavIcons';
import { FaPhoneAlt } from 'react-icons/fa';

export default function Header() {
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchDropdownOpen, setIsSearchDropdownOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const categoryMenuRef = useRef<HTMLDivElement>(null);
  const searchDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        categoryMenuRef.current &&
        !categoryMenuRef.current.contains(event.target as Node)
      ) {
        setIsCategoryMenuOpen(false);
      }
      if (
        searchDropdownRef.current &&
        !searchDropdownRef.current.contains(event.target as Node)
      ) {
        setIsSearchDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const categories = [
    'Laptop',
    'Desktop PC',
    'Components',
    'Peripherals',
    'Gaming',
    'Accessories',
  ];

  const searchCategories = [
    'Tất cả danh mục',
    'Laptop',
    'Desktop PC',
    'Linh kiện',
    'Phụ kiện',
    'Gaming',
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-blue-600 shadow-lg">
      {/* Top Section */}
      <div className="border-b border-gray-400">
        <div className="sm:8 md:mx-16 lg:mx-24 max-w-8xl px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex flex-col gap-3 py-2.5 sm:gap-4 sm:py-3 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:py-3">
            {/* Logo */}
            <div className="flex items-center justify-between lg:justify-start">
              <Link
                href="/"
                className="flex items-center gap-2 text-yellow-400 transition-opacity hover:opacity-80"
                aria-label="Your Computer Store Home"
              >
                <div className="relative flex h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16 items-center justify-center rounded-full bg-blue-500">
                  <span className="text-base sm:text-lg lg:text-xl font-bold text-amber-400">Logo</span>
                </div>
                <span className="text-lg sm:text-xl lg:text-2xl font-bold text-amber-400">
                  Yourstore
                </span>
              </Link>
              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 -mr-2 touch-manipulation"
                aria-label="Toggle mobile menu"
                aria-expanded={isMobileMenuOpen}
              >
                <svg
                  className="h-6 w-6 sm:h-7 sm:w-7 text-white"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {isMobileMenuOpen ? (
                    <path d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>

            {/* Search Bar */}
            <div className="w-full flex-1 lg:max-w-2xl order-3 lg:order-2">
              <form
                className="flex gap-0"
                onSubmit={(e) => {
                  e.preventDefault();
                  // Handle search
                }}
              >
                <div className="relative shrink-0" ref={searchDropdownRef}>
                  <button
                    type="button"
                    onClick={() => setIsSearchDropdownOpen(!isSearchDropdownOpen)}
                    className="flex h-10 sm:h-11 items-center gap-1.5 sm:gap-2 rounded-l-lg border border-r-0 border-gray-300 bg-gray-100 px-2 sm:px-3 md:px-4 text-xs sm:text-sm text-blue-900 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 touch-manipulation"
                    aria-label="Select category"
                    aria-expanded={isSearchDropdownOpen}
                  >
                    <span className="hidden md:inline">Tất cả danh mục</span>
                    <span className="md:hidden text-xs">Tất cả</span>
                    <svg
                      className={`h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 transition-transform ${
                        isSearchDropdownOpen ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {isSearchDropdownOpen && (
                    <div className="absolute left-0 top-full z-10 mt-1 w-48 sm:w-full rounded-lg border border-gray-300 bg-white shadow-lg max-h-64 overflow-y-auto">
                      <ul className="py-2">
                        {searchCategories.map((category) => (
                          <li key={category}>
                            <button
                              type="button"
                              className="w-full px-4 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-100 active:bg-gray-200 touch-manipulation"
                              onClick={() => setIsSearchDropdownOpen(false)}
                            >
                              {category}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <input
                  type="search"
                  placeholder="Tìm kiếm sản phẩm..."
                  className="h-10 sm:h-11 flex-1 min-w-0 border border-gray-300 px-3 sm:px-4 text-sm sm:text-base text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-label="Search products"
                />
                <button
                  type="submit"
                  className="flex h-10 sm:h-11 items-center justify-center gap-1.5 sm:gap-2 rounded-r-lg border border-l-0 border-gray-300 bg-gray-100 px-3 sm:px-4 text-sm text-gray-700 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 touch-manipulation"
                  aria-label="Search"
                >
                  <svg
                    className="h-4 w-4 sm:h-5 sm:w-5 shrink-0"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <span className="hidden sm:inline text-blue-900">Tìm kiếm</span>
                </button>
              </form>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center justify-end gap-2 sm:gap-3 md:gap-4 order-2 lg:order-3">
              {/* Phone Numbers - Desktop */}
              <div className="hidden items-center gap-2 lg:flex">
                <FaPhoneAlt className="h-4 w-4 text-white" />
                <div className="flex flex-col text-xs text-white">
                  <a
                    href="tel:0901118414"
                    className="hover:text-yellow-400 transition-colors"
                    aria-label="Call 0901 118 414"
                  >
                    0901 118 414
                  </a>
                  <a
                    href="tel:0966454503"
                    className="hover:text-yellow-400 transition-colors"
                    aria-label="Call 0966 454 503"
                  >
                    0966 454 503
                  </a>
                </div>
              </div>

              {/* Login/Register */}
              <Link
                href="/login"
                className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-white transition-colors hover:text-yellow-400 touch-manipulation"
                aria-label="Login or Register"
              >
                <svg
                  className="h-4 w-4 sm:h-5 sm:w-5 shrink-0"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span className="hidden sm:inline">Đăng ký Đăng nhập</span>
                <span className="sm:hidden">Tài khoản</span>
              </Link>

              {/* Shopping Cart */}
              <Link
                href="/cart"
                className="relative flex items-center text-white transition-colors hover:text-yellow-400 touch-manipulation p-1 -mr-1"
                aria-label={`Shopping cart with ${cartCount} items`}
              >
                <svg
                  className="h-5 w-5 sm:h-6 sm:w-6"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full bg-red-500 text-[10px] sm:text-xs font-bold text-white">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Section */}
      <nav className="bg-blue-600" aria-label="Main navigation">
        <div className="sm:8 md:mx-16 lg:mx-24 max-w-8xl px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 md:gap-4 py-2 sm:py-2.5 lg:py-3 lg:gap-6">
            {/* Product Categories */}
            <button
              onClick={() => setIsCategoryMenuOpen(!isCategoryMenuOpen)}
              className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:text-yellow-400 touch-manipulation px-2 py-1.5 -ml-2 sm:ml-0"
              aria-label="Product categories"
              aria-expanded={isCategoryMenuOpen}
            >
              <svg
                className="h-4 w-4 sm:h-5 sm:w-5 shrink-0"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span className="hidden md:inline">DANH MỤC SẢN PHẨM</span>
              <span className="md:hidden">Danh mục</span>
            </button>

            {/* Promotional Links */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 md:gap-4 lg:gap-6">
              <NavLink
                href="/rog-store"
                icon={<ROGBadge />}
                desktopText="ROG Exclusive Store"
                mobileText="ROG"
              />

              <NavLink
                href="/viewed"
                icon={<CheckmarkIcon />}
                desktopText="Sản phẩm bạn đã xem"
                mobileText="Đã xem"
              />

              <NavLink
                href="/flash-sale"
                icon={<FlashIcon />}
                desktopText="Flash sale"
                mobileText="Flash"
              />

              <NavLink
                href="/nationwide"
                icon={<PhoneIcon />}
                desktopText="Mua hàng Toàn Quốc"
                mobileText="Toàn Quốc"
              />

              <NavLink
                href="/business"
                icon={<PhoneIcon />}
                desktopText="Ưu Đãi Doanh Nghiệp"
                mobileText="Doanh Nghiệp"
              />

              <NavLink
                href="/returns"
                icon={<ReturnIcon />}
                desktopText="Đổi trả miễn phí"
                mobileText="Đổi trả"
              />

              <NavLink
                href="/shipping"
                icon={<ShippingIcon />}
                desktopText="Miễn phí vận chuyển"
                mobileText="Vận chuyển"
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Category Dropdown Menu */}
      {isCategoryMenuOpen && (
        <div
          ref={categoryMenuRef}
          className="absolute left-0 sm:left-3 md:left-6 lg:left-28 top-full z-40 w-[calc(100%-1.5rem)] sm:w-80 md:w-72 lg:max-w-72 mt-1 mx-3 sm:mx-0 bg-white shadow-xl rounded-lg border border-gray-200"
        >
          <ul className="py-2">
            {categories.map((category) => (
              <li key={category}>
                <Link
                  href={`/category/${category.toLowerCase().replace(/\s+/g, '-')}`}
                  className="block px-4 sm:px-6 py-2.5 sm:py-3 text-sm text-blue-900 transition-colors hover:bg-blue-100 active:bg-blue-200 touch-manipulation"
                  onClick={() => setIsCategoryMenuOpen(false)}
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-opacity-50 transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          ></div>
          {/* Drawer */}
          <div className="absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-white shadow-xl transform transition-transform">
            <div className="flex h-full flex-col">
              {/* Drawer Header */}
              <div className="flex items-center justify-between bg-blue-800 p-4 sm:p-5">
                <h2 className="text-lg sm:text-xl font-semibold text-white">Menu</h2>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-white transition-colors hover:text-yellow-400 p-2 -mr-2 touch-manipulation"
                  aria-label="Close menu"
                >
                  <svg
                    className="h-6 w-6 sm:h-7 sm:w-7"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-5">
                {/* Phone Numbers - Mobile */}
                <div className="mb-6 sm:mb-8">
                  <h3 className="mb-3 text-sm sm:text-base font-semibold text-gray-700">
                    Liên hệ
                  </h3>
                  <div className="">
                    <a
                      href="tel:0901118414"
                      className="block py-1.5 px-3 text-sm sm:text-base text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors touch-manipulation active:bg-blue-100"
                    >
                      0901 118 414
                    </a>
                    <a
                      href="tel:0966454503"
                      className="block py-1.5 px-3 text-sm sm:text-base text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors touch-manipulation active:bg-blue-100"
                    >
                      0966 454 503
                    </a>
                  </div>
                </div>
                {/* Categories */}
                <div className="mb-6 sm:mb-8">
                  <h3 className="mb-1.5 text-sm sm:text-base font-semibold text-gray-700">
                    Danh mục
                  </h3>
                  <ul className="space-y-1">
                    {categories.map((category) => (
                      <li key={category}>
                        <Link
                          href={`/category/${category.toLowerCase().replace(/\s+/g, '-')}`}
                          className="block py-2.5 px-3 text-sm sm:text-base text-gray-700 transition-colors hover:text-blue-600 hover:bg-blue-50 rounded-lg touch-manipulation active:bg-blue-100"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {category}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Quick Links */}
                <div>
                  <h3 className="mb-3 text-sm sm:text-base font-semibold text-gray-700">
                    Dịch vụ
                  </h3>
                  <ul className="space-y-1">
                    <li>
                      <Link
                        href="/rog-store"
                        className="block py-1.5 px-3 text-sm sm:text-base text-gray-700 transition-colors hover:text-blue-600 hover:bg-blue-50 rounded-lg touch-manipulation active:bg-blue-100"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        ROG Exclusive Store
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/flash-sale"
                        className="block py-1.5 px-3 text-sm sm:text-base text-gray-700 transition-colors hover:text-blue-600 hover:bg-blue-50 rounded-lg touch-manipulation active:bg-blue-100"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Flash sale
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

