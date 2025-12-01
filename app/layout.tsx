import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Yourstore Computer Store - Your Tech Destination",
  description: "Shop the latest computers, laptops, components, and gaming gear at Yourstore Computer Store",
  keywords: ["computer store", "laptops", "gaming PCs", "components", "electronics", "Vietnam"],
  openGraph: {
    title: "Yourstore Computer Store",
    description: "Điểm đến đáng tin cậy của bạn cho máy tính, máy tính xách tay và phụ kiện công nghệ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
