"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { MenuItem, CartItem } from "./data";

interface CartContextType {
  items: CartItem[];
  addItem: (item: MenuItem, options?: { sides?: { name: string; price: number }[]; sauce?: string; instructions?: string; quantity?: number }) => void;
  removeItem: (itemId: number) => void;
  updateQuantity: (itemId: number, quantity: number) => void;
  clearCart: () => void;
  subtotal: number;
  tax: number;
  tipPercent: number;
  setTipPercent: (p: number) => void;
  tip: number;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [tipPercent, setTipPercent] = useState(20);

  const addItem = useCallback(
    (
      item: MenuItem,
      options?: {
        sides?: { name: string; price: number }[];
        sauce?: string;
        instructions?: string;
        quantity?: number;
      }
    ) => {
      const newCartItem: CartItem = {
        ...item,
        quantity: options?.quantity || 1,
        selectedSides: options?.sides || [],
        selectedSauce: options?.sauce || "No Sauce",
        specialInstructions: options?.instructions || "",
      };

      setItems((prev) => {
        // Check if same item with same options exists
        const existingIdx = prev.findIndex(
          (i) =>
            i.id === item.id &&
            i.selectedSauce === newCartItem.selectedSauce &&
            JSON.stringify(i.selectedSides) === JSON.stringify(newCartItem.selectedSides)
        );
        if (existingIdx > -1) {
          const updated = [...prev];
          updated[existingIdx] = {
            ...updated[existingIdx],
            quantity: updated[existingIdx].quantity + (options?.quantity || 1),
          };
          return updated;
        }
        return [...prev, newCartItem];
      });
    },
    []
  );

  const removeItem = useCallback((itemId: number) => {
    setItems((prev) => prev.filter((_, idx) => idx !== itemId));
  }, []);

  const updateQuantity = useCallback((idx: number, quantity: number) => {
    if (quantity < 1) return;
    setItems((prev) => {
      const updated = [...prev];
      updated[idx] = { ...updated[idx], quantity };
      return updated;
    });
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const subtotal = items.reduce((sum, item) => {
    const sidesTotal = item.selectedSides.reduce((s, side) => s + side.price, 0);
    return sum + (item.price + sidesTotal) * item.quantity;
  }, 0);

  const tax = subtotal * 0.085;
  const tip = subtotal * (tipPercent / 100);
  const total = subtotal + tax + tip;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        subtotal,
        tax,
        tipPercent,
        setTipPercent,
        tip,
        total,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
