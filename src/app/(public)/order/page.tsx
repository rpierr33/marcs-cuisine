"use client";

import { useState } from "react";
import Image from "next/image";
import { menuItems, sideOptions, sauceOptions } from "@/lib/data";
import type { MenuItem } from "@/lib/data";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/utils";

const categories = ["All", "Appetizers", "Entrées", "Sides", "Desserts", "Drinks"];
const tipOptions = [0, 15, 20, 25];

/* ------------------------------------------------------------------ */
/*  Customization Modal                                                */
/* ------------------------------------------------------------------ */
function CustomizeModal({
  item,
  onClose,
  onAdd,
}: {
  item: MenuItem;
  onClose: () => void;
  onAdd: (opts: {
    sides: { name: string; price: number }[];
    sauce: string;
    instructions: string;
    quantity: number;
  }) => void;
}) {
  const [selectedSides, setSelectedSides] = useState<{ name: string; price: number }[]>([]);
  const [selectedSauce, setSelectedSauce] = useState("No Sauce");
  const [instructions, setInstructions] = useState("");
  const [quantity, setQuantity] = useState(1);

  function toggleSide(side: { name: string; price: number }) {
    setSelectedSides((prev) => {
      const exists = prev.find((s) => s.name === side.name);
      if (exists) return prev.filter((s) => s.name !== side.name);
      return [...prev, side];
    });
  }

  const sidesTotal = selectedSides.reduce((sum, s) => sum + s.price, 0);
  const lineTotal = (item.price + sidesTotal) * quantity;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-midnight border border-gold/30 w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-sm">
        {/* Header Image */}
        <div className="relative h-48 w-full">
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            className="object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 bg-midnight/80 text-ivory w-8 h-8 flex items-center justify-center rounded-sm hover:bg-midnight transition-colors"
          >
            &times;
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Title & Price */}
          <div>
            <h2 className="font-display text-2xl text-ivory">{item.name}</h2>
            <p className="text-gold font-body mt-1">{formatPrice(item.price)}</p>
            <p className="text-ivory/50 font-body text-sm mt-2 leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Sides Selection */}
          <div>
            <h3 className="font-display text-lg text-ivory mb-3">
              Add Sides
              <span className="font-body text-xs text-ivory/40 ml-2">
                (select multiple)
              </span>
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {sideOptions.map((side) => {
                const isSelected = selectedSides.some((s) => s.name === side.name);
                return (
                  <button
                    key={side.name}
                    onClick={() => toggleSide(side)}
                    className={`custom-option flex items-center justify-between text-left ${
                      isSelected ? "selected" : ""
                    }`}
                  >
                    <span className="font-body text-sm text-ivory">
                      {side.name}
                    </span>
                    <span className="font-body text-xs text-gold">
                      +{formatPrice(side.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dipping Sauce */}
          <div>
            <h3 className="font-display text-lg text-ivory mb-3">
              Dipping Sauce
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {sauceOptions.map((sauce) => (
                <button
                  key={sauce}
                  onClick={() => setSelectedSauce(sauce)}
                  className={`custom-option text-left ${
                    selectedSauce === sauce ? "selected" : ""
                  }`}
                >
                  <span className="font-body text-sm text-ivory">{sauce}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Special Instructions */}
          <div>
            <h3 className="font-display text-lg text-ivory mb-3">
              Special Instructions
            </h3>
            <textarea
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="Allergies, preferences, special requests..."
              rows={3}
              className="w-full bg-midnight border border-gold/30 rounded-sm px-3 py-2 font-body text-sm text-ivory placeholder:text-ivory/30 focus:outline-none focus:border-gold resize-none"
            />
          </div>

          {/* Quantity */}
          <div>
            <h3 className="font-display text-lg text-ivory mb-3">Quantity</h3>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-9 h-9 flex items-center justify-center border border-gold/30 text-ivory font-body rounded-sm hover:border-gold transition-colors"
              >
                &minus;
              </button>
              <span className="font-body text-ivory text-lg w-8 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-9 h-9 flex items-center justify-center border border-gold/30 text-ivory font-body rounded-sm hover:border-gold transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={() =>
              onAdd({
                sides: selectedSides,
                sauce: selectedSauce,
                instructions,
                quantity,
              })
            }
            className="w-full bg-gold text-midnight font-body font-medium uppercase tracking-wide text-sm py-3 rounded-sm hover:bg-gold/90 transition-colors"
          >
            Add to Cart &mdash; {formatPrice(lineTotal)}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Order Page                                                         */
/* ------------------------------------------------------------------ */
export default function OrderPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [customizeItem, setCustomizeItem] = useState<MenuItem | null>(null);
  const [fulfillment, setFulfillment] = useState<"pickup" | "delivery">("pickup");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [orderInstructions, setOrderInstructions] = useState("");
  const [mobileCartOpen, setMobileCartOpen] = useState(false);

  const cart = useCart();

  const filteredItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  function handleAddToCart(opts: {
    sides: { name: string; price: number }[];
    sauce: string;
    instructions: string;
    quantity: number;
  }) {
    if (!customizeItem) return;
    cart.addItem(customizeItem, opts);
    setCustomizeItem(null);
  }

  function handleCheckout() {
    if (cart.items.length === 0) {
      alert("Your cart is empty. Please add items before proceeding.");
      return;
    }
    if (!customerName || !customerEmail || !customerPhone) {
      alert("Please fill in your name, email, and phone number.");
      return;
    }
    if (fulfillment === "delivery" && !customerAddress) {
      alert("Please provide a delivery address.");
      return;
    }
    alert(
      "Payment processing is not yet configured. Your order has been noted — we will integrate Stripe shortly."
    );
  }

  return (
    <div className="bg-midnight min-h-screen">
      {/* Hero */}
      <section className="pt-36 pb-16 text-center">
        <h1 className="font-display text-5xl md:text-6xl text-ivory mb-4">
          Order Online
        </h1>
        <p className="font-body text-ivory/60 text-lg max-w-xl mx-auto">
          Build your perfect Haitian meal
        </p>
        <div className="gold-divider w-24 mx-auto mt-8" />
      </section>

      <div className="max-w-7xl mx-auto px-4 pb-20 lg:flex lg:gap-8">
        {/* ---- LEFT: Menu Items ---- */}
        <div className="lg:flex-1 min-w-0">
          {/* Category Tabs */}
          <nav className="sticky top-20 z-30 bg-midnight border-b border-gold/20 -mx-4 px-4">
            <div className="flex gap-6 overflow-x-auto py-4 scrollbar-hide">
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

          {/* Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-midnight border-t-2 border-gold group"
              >
                <div className="relative w-full h-[180px] overflow-hidden">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-display text-lg text-ivory">
                      {item.name}
                    </h3>
                    <span className="font-display text-base text-gold ml-3 shrink-0">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                  <p className="font-body text-ivory/50 text-xs leading-relaxed mb-3 line-clamp-2">
                    {item.description}
                  </p>
                  <button
                    onClick={() => setCustomizeItem(item)}
                    className="font-body text-[10px] uppercase tracking-[0.2em] text-gold border border-gold/40 px-5 py-2 hover:bg-gold hover:text-midnight transition-colors duration-300"
                  >
                    Add to Order
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <p className="text-center text-ivory/40 font-body py-16">
              No items in this category yet.
            </p>
          )}
        </div>

        {/* ---- RIGHT: Cart Sidebar (desktop) ---- */}
        <aside className="hidden lg:block lg:w-[380px] lg:flex-shrink-0">
          <div className="sticky top-28">
            <CartPanel
              cart={cart}
              fulfillment={fulfillment}
              setFulfillment={setFulfillment}
              customerName={customerName}
              setCustomerName={setCustomerName}
              customerEmail={customerEmail}
              setCustomerEmail={setCustomerEmail}
              customerPhone={customerPhone}
              setCustomerPhone={setCustomerPhone}
              customerAddress={customerAddress}
              setCustomerAddress={setCustomerAddress}
              orderInstructions={orderInstructions}
              setOrderInstructions={setOrderInstructions}
              onCheckout={handleCheckout}
            />
          </div>
        </aside>
      </div>

      {/* ---- Mobile Cart Toggle ---- */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40">
        {!mobileCartOpen && cart.itemCount > 0 && (
          <button
            onClick={() => setMobileCartOpen(true)}
            className="w-full bg-gold text-midnight font-body font-medium uppercase tracking-wide text-sm py-4 flex items-center justify-center gap-3"
          >
            View Cart ({cart.itemCount}) &mdash; {formatPrice(cart.total)}
          </button>
        )}
      </div>

      {/* ---- Mobile Cart Drawer ---- */}
      {mobileCartOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col">
          <div
            className="absolute inset-0 bg-black/70"
            onClick={() => setMobileCartOpen(false)}
          />
          <div className="relative mt-auto bg-midnight border-t border-gold/30 max-h-[85vh] overflow-y-auto cart-drawer">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gold/20">
              <h2 className="font-display text-xl text-ivory">Your Order</h2>
              <button
                onClick={() => setMobileCartOpen(false)}
                className="text-ivory/50 hover:text-ivory text-2xl leading-none"
              >
                &times;
              </button>
            </div>
            <div className="p-4">
              <CartPanel
                cart={cart}
                fulfillment={fulfillment}
                setFulfillment={setFulfillment}
                customerName={customerName}
                setCustomerName={setCustomerName}
                customerEmail={customerEmail}
                setCustomerEmail={setCustomerEmail}
                customerPhone={customerPhone}
                setCustomerPhone={setCustomerPhone}
                customerAddress={customerAddress}
                setCustomerAddress={setCustomerAddress}
                orderInstructions={orderInstructions}
                setOrderInstructions={setOrderInstructions}
                onCheckout={handleCheckout}
              />
            </div>
          </div>
        </div>
      )}

      {/* ---- Customize Modal ---- */}
      {customizeItem && (
        <CustomizeModal
          item={customizeItem}
          onClose={() => setCustomizeItem(null)}
          onAdd={handleAddToCart}
        />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Cart Panel (shared between sidebar and mobile drawer)              */
/* ------------------------------------------------------------------ */
function CartPanel({
  cart,
  fulfillment,
  setFulfillment,
  customerName,
  setCustomerName,
  customerEmail,
  setCustomerEmail,
  customerPhone,
  setCustomerPhone,
  customerAddress,
  setCustomerAddress,
  orderInstructions,
  setOrderInstructions,
  onCheckout,
}: {
  cart: ReturnType<typeof useCart>;
  fulfillment: "pickup" | "delivery";
  setFulfillment: (v: "pickup" | "delivery") => void;
  customerName: string;
  setCustomerName: (v: string) => void;
  customerEmail: string;
  setCustomerEmail: (v: string) => void;
  customerPhone: string;
  setCustomerPhone: (v: string) => void;
  customerAddress: string;
  setCustomerAddress: (v: string) => void;
  orderInstructions: string;
  setOrderInstructions: (v: string) => void;
  onCheckout: () => void;
}) {
  const inputClass =
    "w-full bg-midnight border border-gold/30 rounded-sm px-3 py-2 font-body text-sm text-ivory placeholder:text-ivory/30 focus:outline-none focus:border-gold";

  return (
    <div className="bg-midnight border border-gold/20 rounded-sm">
      {/* Cart Header */}
      <div className="px-5 py-4 border-b border-gold/20">
        <h2 className="font-display text-xl text-ivory">Your Order</h2>
      </div>

      {/* Cart Items */}
      <div className="px-5 py-4 space-y-4 max-h-[300px] overflow-y-auto">
        {cart.items.length === 0 ? (
          <p className="text-ivory/40 font-body text-sm text-center py-6">
            Your cart is empty
          </p>
        ) : (
          cart.items.map((item, idx) => {
            const sidesTotal = item.selectedSides.reduce(
              (sum, s) => sum + s.price,
              0
            );
            const lineTotal = (item.price + sidesTotal) * item.quantity;
            return (
              <div key={idx} className="border-b border-gold/10 pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display text-ivory text-base">
                      {item.name}
                    </h4>
                    {item.selectedSides.length > 0 && (
                      <p className="font-body text-xs text-ivory/40 mt-1">
                        + {item.selectedSides.map((s) => s.name).join(", ")}
                      </p>
                    )}
                    {item.selectedSauce !== "No Sauce" && (
                      <p className="font-body text-xs text-ivory/40">
                        {item.selectedSauce}
                      </p>
                    )}
                    {item.specialInstructions && (
                      <p className="font-body text-xs text-ivory/30 italic">
                        &ldquo;{item.specialInstructions}&rdquo;
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() => cart.removeItem(idx)}
                    className="text-ivory/30 hover:text-crimson text-sm ml-2"
                  >
                    &times;
                  </button>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() =>
                        cart.updateQuantity(idx, item.quantity - 1)
                      }
                      className="w-7 h-7 flex items-center justify-center border border-gold/30 text-ivory text-xs rounded-sm hover:border-gold"
                    >
                      &minus;
                    </button>
                    <span className="font-body text-ivory text-sm">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        cart.updateQuantity(idx, item.quantity + 1)
                      }
                      className="w-7 h-7 flex items-center justify-center border border-gold/30 text-ivory text-xs rounded-sm hover:border-gold"
                    >
                      +
                    </button>
                  </div>
                  <span className="font-body text-gold text-sm">
                    {formatPrice(lineTotal)}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Totals */}
      {cart.items.length > 0 && (
        <div className="px-5 py-4 border-t border-gold/20 space-y-2">
          <div className="flex justify-between font-body text-sm text-ivory/70">
            <span>Subtotal</span>
            <span>{formatPrice(cart.subtotal)}</span>
          </div>
          <div className="flex justify-between font-body text-sm text-ivory/70">
            <span>Tax (8.5%)</span>
            <span>{formatPrice(cart.tax)}</span>
          </div>

          {/* Tip Selector */}
          <div>
            <p className="font-body text-xs text-ivory/50 uppercase tracking-wide mb-2 mt-2">
              Tip
            </p>
            <div className="flex gap-2">
              {tipOptions.map((pct) => (
                <button
                  key={pct}
                  onClick={() => cart.setTipPercent(pct)}
                  className={`flex-1 py-1.5 font-body text-xs rounded-sm border transition-colors ${
                    cart.tipPercent === pct
                      ? "border-gold bg-gold/10 text-gold"
                      : "border-gold/30 text-ivory/50 hover:border-gold/60"
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
            <div className="flex justify-between font-body text-sm text-ivory/70 mt-2">
              <span>Tip</span>
              <span>{formatPrice(cart.tip)}</span>
            </div>
          </div>

          <div className="gold-divider my-3" />

          <div className="flex justify-between font-display text-lg text-ivory">
            <span>Total</span>
            <span className="text-gold">{formatPrice(cart.total)}</span>
          </div>
        </div>
      )}

      {/* Customer Info */}
      <div className="px-5 py-4 border-t border-gold/20 space-y-4">
        <h3 className="font-display text-lg text-ivory">Your Details</h3>

        {/* Fulfillment Toggle */}
        <div className="flex border border-gold/30 rounded-sm overflow-hidden">
          <button
            onClick={() => setFulfillment("pickup")}
            className={`flex-1 py-2 font-body text-xs uppercase tracking-wide transition-colors ${
              fulfillment === "pickup"
                ? "bg-gold text-midnight"
                : "text-ivory/50 hover:text-ivory"
            }`}
          >
            Pickup
          </button>
          <button
            onClick={() => setFulfillment("delivery")}
            className={`flex-1 py-2 font-body text-xs uppercase tracking-wide transition-colors ${
              fulfillment === "delivery"
                ? "bg-gold text-midnight"
                : "text-ivory/50 hover:text-ivory"
            }`}
          >
            Delivery
          </button>
        </div>

        <input
          type="text"
          placeholder="Full Name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          className={inputClass}
        />
        <input
          type="email"
          placeholder="Email"
          value={customerEmail}
          onChange={(e) => setCustomerEmail(e.target.value)}
          className={inputClass}
        />
        <input
          type="tel"
          placeholder="Phone"
          value={customerPhone}
          onChange={(e) => setCustomerPhone(e.target.value)}
          className={inputClass}
        />

        {fulfillment === "delivery" && (
          <input
            type="text"
            placeholder="Delivery Address"
            value={customerAddress}
            onChange={(e) => setCustomerAddress(e.target.value)}
            className={inputClass}
          />
        )}

        <textarea
          placeholder="Order-level special instructions..."
          value={orderInstructions}
          onChange={(e) => setOrderInstructions(e.target.value)}
          rows={2}
          className={`${inputClass} resize-none`}
        />
      </div>

      {/* Checkout */}
      <div className="px-5 py-4 border-t border-gold/20">
        <button
          onClick={onCheckout}
          disabled={cart.items.length === 0}
          className="w-full bg-gold text-midnight font-body font-medium uppercase tracking-wide text-sm py-3 rounded-sm hover:bg-gold/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Proceed to Payment
        </button>
      </div>
    </div>
  );
}
