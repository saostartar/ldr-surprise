import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

// UBAH BAGIAN INI
export const metadata: Metadata = {
  title: "For My Favorite Person ❤️", // Judul di Tab Browser
  description: "Happy 3 Years 11 Months Anniversary. Just a little something for you.",
  openGraph: {
    title: "Happy Anniversary Sayang ❤️",
    description: "Coba buka deh, aku bikin sesuatu buat kamu.",
    // Kalau mau niat, taruh satu foto bagus kalian di folder public, misal 'og-image.jpg'
    // images: ['/og-image.jpg'], 
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}