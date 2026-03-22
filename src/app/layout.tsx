import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import { CartProvider } from "@/lib/cart-context";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Marc's Cuisine | Luxury Haitian Fine Dining",
    template: "%s | Marc's Cuisine",
  },
  description:
    "Marc's Cuisine offers an elevated Haitian fine dining experience. Explore authentic Haitian dishes, private dining, catering, and events in a refined atmosphere.",
  keywords: [
    "Haitian restaurant",
    "fine dining",
    "Haitian food",
    "Caribbean cuisine",
    "Marc's Cuisine",
    "luxury restaurant",
    "Haitian cuisine Oakland Park",
    "Haitian cuisine Fort Lauderdale",
  ],
  openGraph: {
    type: "website",
    siteName: "Marc's Cuisine",
    title: "Marc's Cuisine | Luxury Haitian Fine Dining",
    description:
      "Experience the art of Haitian fine dining at Marc's Cuisine.",
    images: [{ url: "/images/food-spread.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${dmSans.variable} font-body antialiased`}
      >
        <CartProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
