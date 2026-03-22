"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", href: "/admin/dashboard", icon: "grid" },
  { label: "Orders", href: "/admin/orders", icon: "package" },
  { label: "Inquiries", href: "/admin/inquiries", icon: "mail" },
  { label: "Menu", href: "/admin/menu", icon: "utensils" },
];

function NavIcon({ icon, className }: { icon: string; className?: string }) {
  const base = cn("w-5 h-5", className);
  switch (icon) {
    case "grid":
      return (
        <svg className={base} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
        </svg>
      );
    case "package":
      return (
        <svg className={base} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
        </svg>
      );
    case "mail":
      return (
        <svg className={base} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
        </svg>
      );
    case "utensils":
      return (
        <svg className={base} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513M15 8.25v-1.5m-6 1.5v-1.5m12 9.75l-1.5.75a3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0L3 16.5m15-3.379a48.474 48.474 0 00-6-.371c-2.032 0-4.034.126-6 .371m12 0c.39.049.777.102 1.163.16 1.07.16 1.837 1.094 1.837 2.175v5.169c0 .621-.504 1.125-1.125 1.125H4.125A1.125 1.125 0 013 20.625v-5.17c0-1.08.768-2.014 1.837-2.174A47.78 47.78 0 016 13.12M12.265 3.11a.375.375 0 11-.53 0L12 2.845l.265.265z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [authenticated] = useState(true);

  // Login page gets its own layout (no sidebar)
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (!authenticated) {
    return (
      <div className="fixed inset-0 z-[9999] bg-midnight flex items-center justify-center">
        <div className="text-center">
          <p className="text-ivory/60 font-body text-lg mb-4">You must be logged in to access the admin panel.</p>
          <Link href="/admin/login" className="text-gold underline font-body">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  const currentPage = navItems.find((item) => pathname.startsWith(item.href))?.label ?? "Admin";

  return (
    <div className="fixed inset-0 z-[9999] flex bg-midnight">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 bg-midnight border-r border-gold/10 flex flex-col">
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-gold/10">
          <Link href="/admin/dashboard" className="flex items-center gap-3">
            <Image src="/images/logo.png" alt="Marc's Cuisine" width={32} height={32} className="object-contain" />
            <span className="font-display text-gold text-lg tracking-wide">Marc&apos;s Cuisine</span>
          </Link>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-3 py-6 space-y-1">
          {navItems.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded text-sm font-body transition-colors duration-200",
                  active
                    ? "bg-gold/10 text-gold"
                    : "text-ivory/50 hover:text-ivory/80 hover:bg-white/5"
                )}
              >
                <NavIcon icon={item.icon} className={active ? "text-gold" : undefined} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="px-3 pb-6">
          <button
            onClick={() => router.push("/admin/login")}
            className="flex items-center gap-3 px-3 py-2.5 rounded text-sm font-body text-ivory/40 hover:text-crimson hover:bg-white/5 transition-colors duration-200 w-full"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
            </svg>
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-16 shrink-0 border-b border-gold/10 flex items-center justify-between px-8">
          <div>
            <span className="text-ivory/40 text-xs font-body uppercase tracking-widest">Admin Panel</span>
            <h1 className="text-ivory font-display text-xl -mt-0.5">{currentPage}</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-gold/20 flex items-center justify-center">
              <span className="text-gold text-xs font-body font-medium">MC</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-8 bg-[#0a1520]">
          {children}
        </main>
      </div>
    </div>
  );
}
