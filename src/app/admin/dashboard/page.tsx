"use client";

import { dummyOrders, dummyInquiries } from "@/lib/data";
import type { Order, Inquiry } from "@/lib/data";
import { formatPrice, formatDateTime, cn } from "@/lib/utils";
import Link from "next/link";

const orderStatusColors: Record<Order["status"], string> = {
  pending: "bg-amber-500/15 text-amber-400",
  confirmed: "bg-blue-500/15 text-blue-400",
  preparing: "bg-purple-500/15 text-purple-400",
  ready: "bg-teal-500/15 text-teal-400",
  delivered: "bg-green-500/15 text-green-400",
  cancelled: "bg-red-500/15 text-red-400",
};

const inquiryStatusColors: Record<Inquiry["status"], string> = {
  new: "bg-amber-500/15 text-amber-400",
  in_review: "bg-blue-500/15 text-blue-400",
  responded: "bg-green-500/15 text-green-400",
  closed: "bg-white/10 text-ivory/40",
};

function StatusBadge({ status, colors }: { status: string; colors: Record<string, string> }) {
  return (
    <span className={cn("px-2 py-0.5 rounded text-xs font-body capitalize", colors[status])}>
      {status.replace("_", " ")}
    </span>
  );
}

export default function AdminDashboardPage() {
  const today = new Date().toISOString().split("T")[0];
  const todayOrders = dummyOrders.filter((o) => o.createdAt.startsWith(today));
  const pendingOrders = dummyOrders.filter((o) => o.status === "pending");
  const newInquiries = dummyInquiries.filter((i) => i.status === "new");
  const totalRevenue = dummyOrders.reduce((sum, o) => sum + o.total, 0);

  const recentOrders = [...dummyOrders]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const recentInquiries = [...dummyInquiries]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const stats = [
    { label: "Orders Today", value: todayOrders.length.toString() },
    { label: "Pending Orders", value: pendingOrders.length.toString() },
    { label: "New Inquiries", value: newInquiries.length.toString() },
    { label: "Total Revenue", value: formatPrice(totalRevenue) },
  ];

  return (
    <div className="space-y-8">
      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-midnight border border-gold/10 rounded p-5"
          >
            <p className="text-ivory/50 text-xs font-body uppercase tracking-wider mb-1">
              {stat.label}
            </p>
            <p className="text-gold font-display text-3xl">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="bg-midnight border border-gold/10 rounded">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gold/10">
          <h2 className="font-display text-ivory text-lg">Recent Orders</h2>
          <Link
            href="/admin/orders"
            className="text-gold text-xs font-body hover:text-gold/80 transition-colors"
          >
            View All
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-body">
            <thead>
              <tr className="border-b border-gold/5">
                <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">ID</th>
                <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">Customer</th>
                <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">Items</th>
                <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">Total</th>
                <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">Status</th>
                <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">Date</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-gold/5 last:border-0 hover:bg-white/[0.02] transition-colors cursor-pointer">
                  <td className="px-5 py-3 text-ivory/60">#{order.id}</td>
                  <td className="px-5 py-3 text-ivory">{order.customerName}</td>
                  <td className="px-5 py-3 text-ivory/60">
                    {order.items[0]?.name}
                    {order.items.length > 1 && (
                      <span className="text-ivory/30"> & {order.items.length - 1} more</span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-ivory">{formatPrice(order.total)}</td>
                  <td className="px-5 py-3">
                    <StatusBadge status={order.status} colors={orderStatusColors} />
                  </td>
                  <td className="px-5 py-3 text-ivory/40">{formatDateTime(order.createdAt)}</td>
                  <td className="px-5 py-3">
                    <Link href="/admin/orders" className="text-gold text-xs font-body hover:text-gold/80 underline">View</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Inquiries */}
      <div className="bg-midnight border border-gold/10 rounded">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gold/10">
          <h2 className="font-display text-ivory text-lg">Recent Inquiries</h2>
          <Link
            href="/admin/inquiries"
            className="text-gold text-xs font-body hover:text-gold/80 transition-colors"
          >
            View All
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-body">
            <thead>
              <tr className="border-b border-gold/5">
                <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">ID</th>
                <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">Name</th>
                <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">Subject</th>
                <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">Status</th>
                <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">Date</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {recentInquiries.map((inquiry) => (
                <tr key={inquiry.id} className="border-b border-gold/5 last:border-0 hover:bg-white/[0.02] transition-colors cursor-pointer">
                  <td className="px-5 py-3 text-ivory/60">#{inquiry.id}</td>
                  <td className="px-5 py-3 text-ivory">{inquiry.name}</td>
                  <td className="px-5 py-3 text-ivory/60">{inquiry.subject}</td>
                  <td className="px-5 py-3">
                    <StatusBadge status={inquiry.status} colors={inquiryStatusColors} />
                  </td>
                  <td className="px-5 py-3 text-ivory/40">{formatDateTime(inquiry.createdAt)}</td>
                  <td className="px-5 py-3">
                    <Link href="/admin/inquiries" className="text-gold text-xs font-body hover:text-gold/80 underline">View</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
