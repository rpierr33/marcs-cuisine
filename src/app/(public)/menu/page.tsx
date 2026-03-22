"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { menuItems } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import FadeUp from "@/components/public/FadeUp";

const categories = ["All", "Appetizers", "Entrées", "Sides", "Desserts", "Drinks"];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-midnight min-h-screen">
      {/* Hero Banner */}
      <section className="pt-36 pb-20 text-center">
        <h1 className="font-display text-5xl md:text-6xl text-ivory mb-4">
          Our Menu
        </h1>
        <p className="font-body text-ivory/60 text-lg max-w-xl mx-auto">
          Curated with care, rooted in tradition
        </p>
        <div className="gold-divider w-24 mx-auto mt-8" />
      </section>

      {/* Category Tabs */}
      <nav className="sticky top-20 z-30 bg-midnight border-b border-gold/20">
        <div className="max-w-7xl mx-auto px-4 flex gap-6 overflow-x-auto py-4 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-body uppercase tracking-wide text-xs whitespace-nowrap pb-2 transition-colors duration-200 ${
                activeCategory === cat
                  ? "text-gold border-b-2 border-gold"
                  : "text-ivory/50 hover:text-ivory/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </nav>

      {/* Menu Grid */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, idx) => (
            <FadeUp key={item.id} delay={idx * 80}>
              <div className="bg-midnight border-t-2 border-gold group">
                <div className="relative w-full h-[280px] overflow-hidden">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-display text-2xl text-ivory">
                      {item.name}
                    </h3>
                    <span className="font-display text-xl text-gold ml-4 shrink-0">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                  <p className="font-body text-ivory/50 text-sm leading-relaxed mb-5">
                    {item.description}
                  </p>
                  <Link
                    href="/order"
                    className="inline-block font-body text-[10px] uppercase tracking-[0.2em] text-gold border border-gold/40 px-5 py-2 hover:bg-gold hover:text-midnight transition-colors duration-300"
                  >
                    Add to Order
                  </Link>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <p className="text-center text-ivory/40 font-body py-16">
            No items in this category yet.
          </p>
        )}
      </section>
    </div>
  );
}
