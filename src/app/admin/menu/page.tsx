"use client";

import { useState } from "react";
import { menuItems as initialMenuItems } from "@/lib/data";
import type { MenuItem } from "@/lib/data";
import { cn } from "@/lib/utils";

function Toggle({
  enabled,
  onToggle,
}: {
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        "relative inline-flex h-5 w-9 items-center rounded-sm transition-colors",
        enabled ? "bg-gold" : "bg-white/10"
      )}
    >
      <span
        className={cn(
          "inline-block h-3.5 w-3.5 rounded-sm bg-midnight transition-transform",
          enabled ? "translate-x-[18px]" : "translate-x-[3px]"
        )}
      />
    </button>
  );
}

export default function AdminMenuPage() {
  const [items, setItems] = useState<MenuItem[]>(
    initialMenuItems.map((item) => ({ ...item }))
  );

  function updateItem(id: number, updates: Partial<MenuItem>) {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  }

  function handlePriceBlur(id: number, value: string) {
    const parsed = parseFloat(value);
    if (!isNaN(parsed) && parsed >= 0) {
      updateItem(id, { price: parsed });
    } else {
      // Reset to current value by forcing re-render
      setItems((prev) => [...prev]);
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-midnight border border-gold/10 rounded overflow-x-auto">
        <table className="w-full text-sm font-body">
          <thead>
            <tr className="border-b border-gold/5">
              <th className="text-left text-gold font-normal px-5 py-3 text-xs uppercase tracking-wider">Name</th>
              <th className="text-left text-gold font-normal px-5 py-3 text-xs uppercase tracking-wider">Category</th>
              <th className="text-left text-gold font-normal px-5 py-3 text-xs uppercase tracking-wider">Price</th>
              <th className="text-center text-gold font-normal px-5 py-3 text-xs uppercase tracking-wider">Available</th>
              <th className="text-center text-gold font-normal px-5 py-3 text-xs uppercase tracking-wider">Featured</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr
                key={item.id}
                className="border-b border-gold/5 last:border-0 hover:bg-white/[0.02] transition-colors"
              >
                <td className="px-5 py-3">
                  <div className="text-ivory">{item.name}</div>
                  <div className="text-ivory/30 text-xs truncate max-w-xs">
                    {item.description.slice(0, 60)}...
                  </div>
                </td>
                <td className="px-5 py-3">
                  <span className="text-ivory/50 text-xs">{item.category}</span>
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-1">
                    <span className="text-ivory/40">$</span>
                    <input
                      type="number"
                      defaultValue={item.price}
                      onBlur={(e) => handlePriceBlur(item.id, e.target.value)}
                      step="0.01"
                      min="0"
                      className="w-20 bg-white/5 border border-gold/15 rounded px-2 py-1 text-ivory font-body text-sm outline-none focus:border-gold/40 transition-colors"
                    />
                  </div>
                </td>
                <td className="px-5 py-3 text-center">
                  <Toggle
                    enabled={item.available}
                    onToggle={() => updateItem(item.id, { available: !item.available })}
                  />
                </td>
                <td className="px-5 py-3 text-center">
                  <Toggle
                    enabled={item.featured}
                    onToggle={() => updateItem(item.id, { featured: !item.featured })}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
