import { FaPhoneAlt } from "react-icons/fa";
import { IoIosFlash } from "react-icons/io";

interface IconProps {
  className?: string;
}

export const CheckmarkIcon = ({ className = 'h-4 w-4' }: IconProps) => (
  <svg
    className={className}
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    viewBox="0 0 24 24"
    stroke="currentColor"
    aria-hidden="true"
  >
    <path d="M5 13l4 4L19 7" />
  </svg>
);

export const FlashIcon = ({ className = 'h-5 w-5 text-yellow-500' }: IconProps) => (
  <IoIosFlash className={className} />
);

export const PhoneIcon = ({ className = 'h-4 w-4 text-blue-900' }: IconProps) => (
  <FaPhoneAlt className={className} />
);

export const ReturnIcon = ({ className = 'h-4 w-4' }: IconProps) => (
  <svg
    className={className}
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    viewBox="0 0 24 24"
    stroke="currentColor"
    aria-hidden="true"
  >
    <path d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
  </svg>
);

export const ShippingIcon = ({ className = 'h-4 w-4' }: IconProps) => (
  <svg
    className={className}
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    viewBox="0 0 24 24"
    stroke="currentColor"
    aria-hidden="true"
  >
    <path d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
  </svg>
);

export const ROGBadge = () => (
  <span className="rounded bg-red-600 px-2 py-1 text-xs font-bold text-white">
    ROG
  </span>
);

