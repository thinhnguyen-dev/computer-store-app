import Link from 'next/link';
import { ReactNode } from 'react';

interface NavLinkProps {
  href: string;
  icon: ReactNode;
  desktopText: string;
  mobileText: string;
  className?: string;
  ariaLabel?: string;
}

export default function NavLink({
  href,
  icon,
  desktopText,
  mobileText,
  className = '',
  ariaLabel,
}: NavLinkProps) {
  return (
    <Link
      href={href}
      className={`p-3 py-2 rounded-lg bg-gray-100 flex items-center gap-2 text-xs md:text-sm text-blue-900 transition-colors hover:text-blue-600 ${className}`}
      aria-label={ariaLabel || desktopText}
    >
      {icon}
      <span className="hidden sm:inline">{desktopText}</span>
      <span className="sm:hidden">{mobileText}</span>
    </Link>
  );
}

