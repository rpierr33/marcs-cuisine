"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-[80vh] bg-cream flex items-center justify-center px-6 pt-28">
      <div className="max-w-lg w-full text-center">
        {/* Animated Checkmark */}
        <div className="mb-8">
          <div className={`w-24 h-24 mx-auto rounded-full border-2 border-gold flex items-center justify-center transition-all duration-700 ${mounted ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}>
            <svg
              className={`w-12 h-12 text-gold transition-all duration-500 delay-300 ${mounted ? 'opacity-100' : 'opacity-0'}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>

        <h1 className="font-display text-4xl md:text-5xl text-charcoal mb-4">
          Order Confirmed
        </h1>
        <p className="text-muted mb-2">
          Thank you for your order! We&apos;re preparing your meal with care.
        </p>
        {sessionId && (
          <p className="text-sm text-muted/60 mb-8">
            Order ID: {sessionId.slice(0, 20)}...
          </p>
        )}

        <div className="bg-midnight p-8 mb-8" style={{ borderRadius: '2px' }}>
          <p className="text-gold font-body text-sm uppercase tracking-widest mb-2">
            Estimated Time
          </p>
          <p className="font-display text-3xl text-ivory">30–45 Minutes</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/order"
            className="px-8 py-3 border border-gold text-gold font-body text-sm uppercase tracking-widest hover:bg-gold hover:text-midnight transition-all"
          >
            Order More
          </Link>
          <Link
            href="/"
            className="px-8 py-3 bg-gold text-midnight font-body text-sm uppercase tracking-widest hover:bg-gold/90 transition-all"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[80vh] bg-cream flex items-center justify-center">
        <p className="text-muted">Loading...</p>
      </div>
    }>
      <OrderSuccessContent />
    </Suspense>
  );
}
