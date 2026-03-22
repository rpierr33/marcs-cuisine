"use client";

import { useState, useMemo } from "react";
import { dummyOrders } from "@/lib/data";
import type { Order } from "@/lib/data";
import { formatPrice, formatDateTime, cn } from "@/lib/utils";

const statuses: (Order["status"] | "all")[] = [
  "all",
  "pending",
  "confirmed",
  "preparing",
  "ready",
  "delivered",
  "cancelled",
];

const statusColors: Record<Order["status"], string> = {
  pending: "bg-amber-500/15 text-amber-400",
  confirmed: "bg-blue-500/15 text-blue-400",
  preparing: "bg-purple-500/15 text-purple-400",
  ready: "bg-teal-500/15 text-teal-400",
  delivered: "bg-green-500/15 text-green-400",
  cancelled: "bg-red-500/15 text-red-400",
};

const ITEMS_PER_PAGE = 10;

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([...dummyOrders]);
  const [activeTab, setActiveTab] = useState<Order["status"] | "all">("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filtered = useMemo(() => {
    let result = orders;
    if (activeTab !== "all") {
      result = result.filter((o) => o.status === activeTab);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (o) =>
          o.customerName.toLowerCase().includes(q) ||
          o.customerEmail.toLowerCase().includes(q)
      );
    }
    return result.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [orders, activeTab, search]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paged = filtered.slice(page * ITEMS_PER_PAGE, (page + 1) * ITEMS_PER_PAGE);

  function updateStatus(orderId: number, newStatus: Order["status"]) {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
  }

  return (
    <div className="space-y-6">
      {/* Filter tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => {
              setActiveTab(s);
              setPage(0);
            }}
            className={cn(
              "px-3 py-1.5 rounded text-xs font-body capitalize transition-colors",
              activeTab === s
                ? "bg-gold/15 text-gold"
                : "text-ivory/40 hover:text-ivory/60 hover:bg-white/5"
            )}
          >
            {s === "all" ? "All" : s}
          </button>
        ))}
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by customer name or email..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(0);
        }}
        className="w-full max-w-sm bg-white/5 border border-gold/15 rounded px-3 py-2 text-ivory font-body text-sm outline-none focus:border-gold/40 transition-colors placeholder:text-ivory/20"
      />

      {/* Table */}
      <div className="bg-midnight border border-gold/10 rounded overflow-x-auto">
        <table className="w-full text-sm font-body">
          <thead>
            <tr className="border-b border-gold/5">
              <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">ID</th>
              <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">Customer</th>
              <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">Items</th>
              <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">Total</th>
              <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">Type</th>
              <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">Status</th>
              <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">Date</th>
              <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paged.map((order) => (
              <tr
                key={order.id}
                className="border-b border-gold/5 last:border-0 hover:bg-white/[0.02] transition-colors"
              >
                <td className="px-5 py-3 text-ivory/60">#{order.id}</td>
                <td className="px-5 py-3">
                  <div className="text-ivory">{order.customerName}</div>
                  <div className="text-ivory/30 text-xs">{order.customerEmail}</div>
                </td>
                <td className="px-5 py-3 text-ivory/60">
                  {order.items[0]?.name}
                  {order.items.length > 1 && (
                    <span className="text-ivory/30"> & {order.items.length - 1} more</span>
                  )}
                </td>
                <td className="px-5 py-3 text-ivory">{formatPrice(order.total)}</td>
                <td className="px-5 py-3">
                  <span
                    className={cn(
                      "px-2 py-0.5 rounded text-xs capitalize",
                      order.fulfillmentType === "delivery"
                        ? "bg-blue-500/10 text-blue-400"
                        : "bg-ivory/10 text-ivory/60"
                    )}
                  >
                    {order.fulfillmentType}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order.id, e.target.value as Order["status"])}
                    className={cn(
                      "rounded px-2 py-1 text-xs font-body outline-none cursor-pointer border-0",
                      statusColors[order.status],
                      "bg-transparent"
                    )}
                    style={{ WebkitAppearance: "none", appearance: "none", paddingRight: "1rem" }}
                  >
                    {statuses
                      .filter((s) => s !== "all")
                      .map((s) => (
                        <option key={s} value={s} className="bg-midnight text-ivory">
                          {s}
                        </option>
                      ))}
                  </select>
                </td>
                <td className="px-5 py-3 text-ivory/40">{formatDateTime(order.createdAt)}</td>
                <td className="px-5 py-3">
                  <button
                    onClick={() => setSelectedOrder(order)}
                    className="text-gold text-xs font-body hover:text-gold/80 transition-colors underline"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
            {paged.length === 0 && (
              <tr>
                <td colSpan={8} className="px-5 py-8 text-center text-ivory/30">
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-ivory/30 text-xs font-body">
            Showing {page * ITEMS_PER_PAGE + 1}–{Math.min((page + 1) * ITEMS_PER_PAGE, filtered.length)} of{" "}
            {filtered.length}
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="px-3 py-1.5 rounded text-xs font-body text-ivory/40 hover:text-ivory/60 hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            <button
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page >= totalPages - 1}
              className="px-3 py-1.5 rounded text-xs font-body text-ivory/40 hover:text-ivory/60 hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}
      {/* Slide-over panel */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSelectedOrder(null)} />
          <div className="relative w-full max-w-md bg-[#0a1520] border-l border-gold/20 overflow-y-auto">
            <div className="p-6 space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl text-ivory">Order #{selectedOrder.id}</h2>
                <button onClick={() => setSelectedOrder(null)} className="text-ivory/40 hover:text-ivory text-xl">&times;</button>
              </div>

              {/* Status */}
              <div>
                <p className="text-ivory/40 text-xs font-body uppercase tracking-wider mb-2">Status</p>
                <select
                  value={selectedOrder.status}
                  onChange={(e) => {
                    const newStatus = e.target.value as Order["status"];
                    updateStatus(selectedOrder.id, newStatus);
                    setSelectedOrder({ ...selectedOrder, status: newStatus });
                  }}
                  className="bg-white/5 border border-gold/20 rounded px-3 py-2 text-ivory font-body text-sm outline-none w-full"
                >
                  {statuses.filter((s) => s !== "all").map((s) => (
                    <option key={s} value={s} className="bg-midnight text-ivory">{s}</option>
                  ))}
                </select>
              </div>

              {/* Customer Info */}
              <div>
                <p className="text-ivory/40 text-xs font-body uppercase tracking-wider mb-2">Customer</p>
                <div className="space-y-1 text-sm font-body">
                  <p className="text-ivory">{selectedOrder.customerName}</p>
                  <p className="text-ivory/60">{selectedOrder.customerEmail}</p>
                  <p className="text-ivory/60">{selectedOrder.customerPhone}</p>
                </div>
              </div>

              {/* Fulfillment */}
              <div>
                <p className="text-ivory/40 text-xs font-body uppercase tracking-wider mb-2">Fulfillment</p>
                <p className="text-ivory font-body text-sm capitalize">{selectedOrder.fulfillmentType}</p>
                {selectedOrder.address && <p className="text-ivory/60 font-body text-sm mt-1">{selectedOrder.address}</p>}
              </div>

              {/* Items */}
              <div>
                <p className="text-ivory/40 text-xs font-body uppercase tracking-wider mb-2">Items</p>
                <div className="space-y-2">
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm font-body">
                      <span className="text-ivory">{item.quantity}x {item.name}</span>
                      <span className="text-ivory/60">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Totals */}
              <div className="border-t border-gold/10 pt-4 space-y-2">
                <div className="flex justify-between text-sm font-body">
                  <span className="text-ivory/60">Subtotal</span>
                  <span className="text-ivory">${selectedOrder.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-body">
                  <span className="text-ivory/60">Tax</span>
                  <span className="text-ivory">${selectedOrder.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-body">
                  <span className="text-ivory/60">Tip</span>
                  <span className="text-ivory">${selectedOrder.tip.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-body font-medium pt-2 border-t border-gold/10">
                  <span className="text-gold">Total</span>
                  <span className="text-gold">${selectedOrder.total.toFixed(2)}</span>
                </div>
              </div>

              {/* Special Instructions */}
              {selectedOrder.specialInstructions && (
                <div>
                  <p className="text-ivory/40 text-xs font-body uppercase tracking-wider mb-2">Special Instructions</p>
                  <p className="text-ivory/60 font-body text-sm bg-white/5 rounded p-3">{selectedOrder.specialInstructions}</p>
                </div>
              )}

              {/* Date */}
              <div>
                <p className="text-ivory/40 text-xs font-body uppercase tracking-wider mb-2">Order Date</p>
                <p className="text-ivory font-body text-sm">{formatDateTime(selectedOrder.createdAt)}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
