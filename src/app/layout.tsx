import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";

// Load fonts for the soft, feminine aesthetic
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ThriftWoo - Curated Finds, Just for You",
  description: "Discover amazing thrift finds with a soft, feminine touch. From vintage bikinis to dreamy dresses, find your perfect style at ThriftWoo.",
  keywords: "thrift, vintage, clothing, fashion, feminine, sustainable fashion, secondhand",
  authors: [{ name: "ThriftWoo" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${poppins.variable} font-sans antialiased bg-gradient-to-br from-cream-50 via-white to-blush-50 min-h-screen`}
      >
        <CartProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <CartDrawer />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
