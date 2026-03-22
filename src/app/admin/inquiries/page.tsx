"use client";

import { useState, useMemo } from "react";
import { dummyInquiries } from "@/lib/data";
import type { Inquiry } from "@/lib/data";
import { formatDateTime, cn } from "@/lib/utils";

const tabs: (Inquiry["status"] | "all")[] = ["all", "new", "in_review", "responded", "closed"];

const tabLabels: Record<string, string> = {
  all: "All",
  new: "New",
  in_review: "In Review",
  responded: "Responded",
  closed: "Closed",
};

const statusColors: Record<Inquiry["status"], string> = {
  new: "bg-amber-500/15 text-amber-400",
  in_review: "bg-blue-500/15 text-blue-400",
  responded: "bg-green-500/15 text-green-400",
  closed: "bg-white/10 text-ivory/40",
};

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([...dummyInquiries]);
  const [activeTab, setActiveTab] = useState<Inquiry["status"] | "all">("all");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const filtered = useMemo(() => {
    let result = inquiries;
    if (activeTab !== "all") {
      result = result.filter((i) => i.status === activeTab);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.email.toLowerCase().includes(q) ||
          i.subject.toLowerCase().includes(q)
      );
    }
    return result.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [inquiries, activeTab, search]);

  const selected = selectedId !== null ? inquiries.find((i) => i.id === selectedId) ?? null : null;

  function updateInquiry(id: number, updates: Partial<Inquiry>) {
    setInquiries((prev) =>
      prev.map((i) => (i.id === id ? { ...i, ...updates } : i))
    );
  }

  return (
    <div className="space-y-6 relative">
      {/* Filter tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={cn(
              "px-3 py-1.5 rounded text-xs font-body transition-colors",
              activeTab === t
                ? "bg-gold/15 text-gold"
                : "text-ivory/40 hover:text-ivory/60 hover:bg-white/5"
            )}
          >
            {tabLabels[t]}
          </button>
        ))}
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by name, email, or subject..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-sm bg-white/5 border border-gold/15 rounded px-3 py-2 text-ivory font-body text-sm outline-none focus:border-gold/40 transition-colors placeholder:text-ivory/20"
      />

      {/* Table */}
      <div className="bg-midnight border border-gold/10 rounded overflow-x-auto">
        <table className="w-full text-sm font-body">
          <thead>
            <tr className="border-b border-gold/5">
              <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">ID</th>
              <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">Name</th>
              <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">Email</th>
              <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">Subject</th>
              <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">Status</th>
              <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider">Date</th>
              <th className="text-left text-ivory/40 font-normal px-5 py-3 text-xs uppercase tracking-wider"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((inquiry) => (
              <tr
                key={inquiry.id}
                className="border-b border-gold/5 last:border-0 hover:bg-white/[0.02] transition-colors"
              >
                <td className="px-5 py-3 text-ivory/60">#{inquiry.id}</td>
                <td className="px-5 py-3 text-ivory">{inquiry.name}</td>
                <td className="px-5 py-3 text-ivory/50">{inquiry.email}</td>
                <td className="px-5 py-3 text-ivory/60">{inquiry.subject}</td>
                <td className="px-5 py-3">
                  <span
                    className={cn(
                      "px-2 py-0.5 rounded text-xs capitalize",
                      statusColors[inquiry.status]
                    )}
                  >
                    {inquiry.status.replace("_", " ")}
                  </span>
                </td>
                <td className="px-5 py-3 text-ivory/40">{formatDateTime(inquiry.createdAt)}</td>
                <td className="px-5 py-3">
                  <button
                    onClick={() => setSelectedId(inquiry.id)}
                    className="text-gold text-xs font-body hover:text-gold/80 transition-colors"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-8 text-center text-ivory/30">
                  No inquiries found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Slide-over panel */}
      {selected && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={() => setSelectedId(null)}
          />

          {/* Panel */}
          <div className="fixed top-0 right-0 h-full w-96 max-w-full bg-midnight border-l border-gold/10 z-50 flex flex-col shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gold/10 shrink-0">
              <h2 className="font-display text-ivory text-lg">Inquiry #{selected.id}</h2>
              <button
                onClick={() => setSelectedId(null)}
                className="text-ivory/40 hover:text-ivory/60 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-ivory/40 text-xs font-body uppercase tracking-wider mb-1">Name</p>
                  <p className="text-ivory text-sm font-body">{selected.name}</p>
                </div>
                <div>
                  <p className="text-ivory/40 text-xs font-body uppercase tracking-wider mb-1">Email</p>
                  <p className="text-ivory text-sm font-body">{selected.email}</p>
                </div>
                <div>
                  <p className="text-ivory/40 text-xs font-body uppercase tracking-wider mb-1">Phone</p>
                  <p className="text-ivory text-sm font-body">{selected.phone}</p>
                </div>
                <div>
                  <p className="text-ivory/40 text-xs font-body uppercase tracking-wider mb-1">Subject</p>
                  <p className="text-ivory text-sm font-body">{selected.subject}</p>
                </div>
              </div>

              {selected.preferredDate && (
                <div>
                  <p className="text-ivory/40 text-xs font-body uppercase tracking-wider mb-1">Preferred Date</p>
                  <p className="text-ivory text-sm font-body">{selected.preferredDate}</p>
                </div>
              )}

              <div>
                <p className="text-ivory/40 text-xs font-body uppercase tracking-wider mb-1">Message</p>
                <p className="text-ivory/70 text-sm font-body leading-relaxed">{selected.message}</p>
              </div>

              <div>
                <p className="text-ivory/40 text-xs font-body uppercase tracking-wider mb-1">Status</p>
                <select
                  value={selected.status}
                  onChange={(e) =>
                    updateInquiry(selected.id, { status: e.target.value as Inquiry["status"] })
                  }
                  className="bg-white/5 border border-gold/15 rounded px-3 py-2 text-ivory font-body text-sm outline-none focus:border-gold/40 transition-colors w-full"
                >
                  {tabs
                    .filter((t) => t !== "all")
                    .map((t) => (
                      <option key={t} value={t} className="bg-midnight text-ivory">
                        {tabLabels[t]}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <p className="text-ivory/40 text-xs font-body uppercase tracking-wider mb-1">Admin Notes</p>
                <textarea
                  value={selected.adminNotes}
                  onChange={(e) => updateInquiry(selected.id, { adminNotes: e.target.value })}
                  rows={4}
                  className="w-full bg-white/5 border border-gold/15 rounded px-3 py-2 text-ivory font-body text-sm outline-none focus:border-gold/40 transition-colors resize-none placeholder:text-ivory/20"
                  placeholder="Add internal notes..."
                />
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-gold/10 shrink-0">
              <button
                onClick={() => setSelectedId(null)}
                className="w-full bg-gold/10 text-gold font-body text-sm py-2 rounded hover:bg-gold/20 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
