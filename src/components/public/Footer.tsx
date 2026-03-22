"use client";

import Link from "next/link";
import Image from "next/image";
import { restaurantInfo } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-midnight text-ivory/80">
      {/* Newsletter Section */}
      <div className="border-t border-b border-gold/20">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16 text-center">
          <h3 className="font-display text-3xl md:text-4xl text-ivory mb-3">
            Become a Friend of Marc&apos;s
          </h3>
          <p className="font-body text-sm text-ivory/50 mb-8 max-w-md mx-auto">
            Get exclusive access to Chef&apos;s specials, new menu items, events, and more.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="ENTER EMAIL*"
              className="flex-1 bg-transparent border border-ivory/20 px-5 py-3 font-body text-xs tracking-widest text-ivory placeholder:text-ivory/30 focus:outline-none focus:border-gold transition-colors"
            />
            <button
              type="submit"
              className="bg-gold text-midnight px-8 py-3 font-body text-xs tracking-[0.2em] uppercase font-medium hover:bg-gold/90 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Logo & About */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start">
            <Image
              src="/images/logo.png"
              alt="Marc's Cuisine"
              width={180}
              height={110}
              className="mb-6 object-contain drop-shadow-lg"
            />
            <p className="text-sm leading-relaxed text-ivory/40 text-center md:text-left max-w-xs">
              The Art of Haitian Fine Dining. Authentic flavors, refined
              presentation, unforgettable experiences.
            </p>
            {/* Social */}
            <div className="flex gap-4 mt-8">
              <a
                href={restaurantInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-gold/30 flex items-center justify-center hover:bg-gold/10 hover:border-gold transition-all"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </a>
              <a
                href={restaurantInfo.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-gold/30 flex items-center justify-center hover:bg-gold/10 hover:border-gold transition-all"
                aria-label="TikTok"
              >
                <svg className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.46V13a8.28 8.28 0 005.58 2.15V11.7a4.83 4.83 0 01-3.77-1.24V6.69h3.77z" />
                </svg>
              </a>
              <a
                href={restaurantInfo.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-gold/30 flex items-center justify-center hover:bg-gold/10 hover:border-gold transition-all"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h4 className="font-body text-[10px] uppercase tracking-[0.25em] text-gold mb-8">
              Navigate
            </h4>
            <ul className="space-y-4">
              {[
                { href: "/menu", label: "Menu" },
                { href: "/order", label: "Order Online" },
                { href: "/reservations", label: "Reservations" },
                { href: "/events", label: "Events" },
                { href: "/services", label: "Private Dining" },
                { href: "/about", label: "About Us" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-xs tracking-wider text-ivory/50 hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div className="md:col-span-3">
            <h4 className="font-body text-[10px] uppercase tracking-[0.25em] text-gold mb-8">
              Hours
            </h4>
            <ul className="space-y-4">
              {Object.entries(restaurantInfo.hours).map(([day, hours]) => (
                <li key={day} className="flex justify-between gap-6">
                  <span className="font-body text-xs tracking-wider text-ivory/50">{day}</span>
                  <span className={`font-body text-xs tracking-wider ${hours === "Closed" ? "text-crimson/80" : "text-ivory/70"}`}>
                    {hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h4 className="font-body text-[10px] uppercase tracking-[0.25em] text-gold mb-8">
              Contact
            </h4>
            <address className="not-italic space-y-4">
              <p className="font-body text-xs tracking-wider text-ivory/50 leading-relaxed">
                {restaurantInfo.address}
              </p>
              <p>
                <a
                  href={`tel:${restaurantInfo.phone}`}
                  className="font-body text-xs tracking-wider text-ivory/70 hover:text-gold transition-colors"
                >
                  {restaurantInfo.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${restaurantInfo.email}`}
                  className="font-body text-xs tracking-wider text-ivory/70 hover:text-gold transition-colors"
                >
                  {restaurantInfo.email}
                </a>
              </p>
            </address>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-ivory/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-[10px] tracking-widest text-ivory/30 uppercase">
            &copy; {new Date().getFullYear()} Marc&apos;s Cuisine. All rights reserved.
          </p>
          <p className="font-display text-sm text-gold/40 italic">
            #OnlyAtMarcs
          </p>
        </div>
      </div>
    </footer>
  );
}
