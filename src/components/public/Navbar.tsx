"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useCart } from "@/lib/cart-context";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/order", label: "Order Online" },
  { href: "/events", label: "Events" },
  { href: "/services", label: "Private Dining" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Reservations" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { itemCount } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-midnight shadow-lg shadow-black/30"
          : "bg-gradient-to-b from-black/60 to-transparent"
      )}
    >
      {/* Top accent line */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-28">
          {/* Left nav links */}
          <div className="hidden lg:flex items-center gap-7 flex-1">
            {navLinks.slice(0, 3).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "nav-link font-body text-[11px] uppercase tracking-[0.2em] font-light transition-colors duration-300",
                  pathname === link.href
                    ? "text-gold"
                    : "text-ivory/90 hover:text-gold"
                )}
              >
                {link.label}
                {link.href === "/order" && itemCount > 0 && (
                  <span className="ml-1.5 inline-flex items-center justify-center w-4 h-4 text-[9px] bg-crimson text-white rounded-full">
                    {itemCount}
                  </span>
                )}
              </Link>
            ))}
          </div>

          {/* Center Logo */}
          <Link href="/" className="flex flex-col items-center shrink-0">
            <Image
              src="/images/logo.png"
              alt="Marc's Cuisine"
              width={160}
              height={100}
              className="object-contain drop-shadow-lg"
              priority
            />
          </Link>

          {/* Right nav links */}
          <div className="hidden lg:flex items-center gap-7 flex-1 justify-end">
            {navLinks.slice(3).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "nav-link font-body text-[11px] uppercase tracking-[0.2em] font-light transition-colors duration-300",
                  pathname === link.href
                    ? "text-gold"
                    : "text-ivory/90 hover:text-gold"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span
              className={cn(
                "block w-7 h-[1px] bg-ivory transition-all duration-300",
                mobileOpen && "rotate-45 translate-y-[7px]"
              )}
            />
            <span
              className={cn(
                "block w-7 h-[1px] bg-ivory transition-all duration-300",
                mobileOpen && "opacity-0"
              )}
            />
            <span
              className={cn(
                "block w-7 h-[1px] bg-ivory transition-all duration-300",
                mobileOpen && "-rotate-45 -translate-y-[7px]"
              )}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "lg:hidden overflow-hidden transition-all duration-400 bg-midnight/98 backdrop-blur-md",
          mobileOpen ? "max-h-[500px] border-t border-gold/20" : "max-h-0"
        )}
      >
        <div className="px-6 py-6 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "font-body text-[11px] uppercase tracking-[0.25em] py-3 transition-colors border-b border-ivory/5",
                pathname === link.href
                  ? "text-gold"
                  : "text-ivory/70 hover:text-gold"
              )}
            >
              {link.label}
              {link.href === "/order" && itemCount > 0 && (
                <span className="ml-2 inline-flex items-center justify-center w-4 h-4 text-[9px] bg-crimson text-white rounded-full">
                  {itemCount}
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
