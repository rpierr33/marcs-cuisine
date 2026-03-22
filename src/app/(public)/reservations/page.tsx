"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import FadeUp from "@/components/public/FadeUp";
import { restaurantInfo } from "@/lib/data";

const partySizes = Array.from({ length: 20 }, (_, i) => i + 1);

const timeSlots = [
  "5:00 PM", "5:15 PM", "5:30 PM", "5:45 PM",
  "6:00 PM", "6:15 PM", "6:30 PM", "6:45 PM",
  "7:00 PM", "7:15 PM", "7:30 PM", "7:45 PM",
  "8:00 PM", "8:15 PM", "8:30 PM", "8:45 PM",
  "9:00 PM", "9:15 PM", "9:30 PM",
];

const seatingOptions = ["Standard", "High Top", "Bar", "Outdoor"];

export default function ReservationsPage() {
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [partySize, setPartySize] = useState(2);
  const [preferredTime, setPreferredTime] = useState("6:30 PM");
  const [selectedTime, setSelectedTime] = useState("6:30 PM");
  const [seating, setSeating] = useState("Standard");
  const [resName, setResName] = useState("");
  const [resEmail, setResEmail] = useState("");
  const [resPhone, setResPhone] = useState("");
  const [resNotes, setResNotes] = useState("");
  const [success, setSuccess] = useState(false);

  const availableTimes = useMemo(() => {
    const idx = timeSlots.indexOf(preferredTime);
    const start = Math.max(0, idx - 2);
    return timeSlots.slice(start, start + 5);
  }, [preferredTime]);

  const formattedDate = useMemo(() => {
    const d = new Date(date + "T12:00:00");
    const today = new Date();
    const isToday = d.toDateString() === today.toDateString();
    return isToday
      ? `Today, ${d.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`
      : d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  }, [date]);

  function handleReserve() {
    if (!resName || !resPhone) {
      alert("Please enter your name and phone number.");
      return;
    }
    setSuccess(true);
  }

  return (
    <>
      {/* Hero */}
      <section className="relative h-[280px] overflow-hidden">
        <Image
          src="/images/food-spread.jpg"
          alt="Marc's Cuisine"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-midnight/60" />
        <div className="relative z-10 h-full flex items-center justify-center pt-20">
          <h1 className="font-display text-4xl md:text-5xl text-ivory">
            Reservations
          </h1>
        </div>
      </section>

      {/* Reservation Content */}
      <section className="bg-cream py-12 lg:py-16 min-h-[60vh]">
        <div className="max-w-3xl mx-auto px-6">
          {!success ? (
            <FadeUp>
              <div className="space-y-8">
                {/* Header */}
                <div className="text-center">
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <div className="h-px bg-charcoal/20 flex-1" />
                    <h2 className="font-body text-sm font-medium text-charcoal uppercase tracking-wider">
                      Reservation Details
                    </h2>
                    <div className="h-px bg-charcoal/20 flex-1" />
                  </div>
                </div>

                {/* Location Card */}
                <div className="bg-white border border-charcoal/10 p-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 0115 0z" />
                    </svg>
                    <div>
                      <p className="font-body text-sm font-medium text-charcoal">Marc&apos;s Cuisine</p>
                      <p className="font-body text-xs text-muted">{restaurantInfo.address}</p>
                    </div>
                  </div>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(restaurantInfo.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-xs text-midnight uppercase tracking-wider hover:text-gold transition-colors"
                  >
                    Directions
                  </a>
                </div>

                {/* Date / Party Size / Time */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white border border-charcoal/10 p-4 flex items-center gap-3">
                    <svg className="w-5 h-5 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                    </svg>
                    <div className="flex-1">
                      <p className="font-body text-[10px] text-muted uppercase tracking-wider">Date</p>
                      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} min={new Date().toISOString().split("T")[0]} className="font-body text-sm text-charcoal font-medium bg-transparent outline-none w-full" />
                    </div>
                  </div>
                  <div className="bg-white border border-charcoal/10 p-4 flex items-center gap-3">
                    <svg className="w-5 h-5 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                    </svg>
                    <div className="flex-1">
                      <p className="font-body text-[10px] text-muted uppercase tracking-wider">Party Size</p>
                      <select value={partySize} onChange={(e) => setPartySize(Number(e.target.value))} className="font-body text-sm text-charcoal font-medium bg-transparent outline-none w-full appearance-none">
                        {partySizes.map((n) => (<option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>))}
                      </select>
                    </div>
                  </div>
                  <div className="bg-white border border-charcoal/10 p-4 flex items-center gap-3">
                    <svg className="w-5 h-5 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div className="flex-1">
                      <p className="font-body text-[10px] text-muted uppercase tracking-wider">Preferred Time</p>
                      <select value={preferredTime} onChange={(e) => { setPreferredTime(e.target.value); setSelectedTime(e.target.value); }} className="font-body text-sm text-charcoal font-medium bg-transparent outline-none w-full appearance-none">
                        {timeSlots.map((t) => (<option key={t} value={t}>{t}</option>))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Available Times */}
                <div>
                  <h3 className="font-body text-sm font-medium text-charcoal mb-4">Select From Available Times</h3>
                  <div className="flex flex-wrap gap-3">
                    {availableTimes.map((time) => (
                      <button key={time} onClick={() => setSelectedTime(time)} className={`px-5 py-3 font-body text-sm transition-colors ${selectedTime === time ? "bg-midnight text-ivory" : "bg-white border border-charcoal/20 text-charcoal hover:border-midnight"}`}>
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Seating Options */}
                <div>
                  <h3 className="font-body text-sm font-medium text-charcoal mb-4">Seating Options</h3>
                  <div className="flex flex-wrap gap-4">
                    {seatingOptions.map((opt) => (
                      <label key={opt} className="flex items-center gap-2 cursor-pointer" onClick={() => setSeating(opt)}>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${seating === opt ? "border-midnight" : "border-charcoal/30"}`}>
                          {seating === opt && <div className="w-2.5 h-2.5 rounded-full bg-midnight" />}
                        </div>
                        <span className="font-body text-sm text-charcoal">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Guest Info */}
                <div className="border-t border-charcoal/10 pt-8 space-y-4">
                  <h3 className="font-body text-sm font-medium text-charcoal mb-2">Guest Information</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input type="text" placeholder="Full Name *" value={resName} onChange={(e) => setResName(e.target.value)} required className="bg-white border border-charcoal/20 px-4 py-3 font-body text-sm text-charcoal placeholder:text-muted/60 focus:border-midnight outline-none" />
                    <input type="tel" placeholder="Phone Number *" value={resPhone} onChange={(e) => setResPhone(e.target.value)} required className="bg-white border border-charcoal/20 px-4 py-3 font-body text-sm text-charcoal placeholder:text-muted/60 focus:border-midnight outline-none" />
                    <input type="email" placeholder="Email (optional)" value={resEmail} onChange={(e) => setResEmail(e.target.value)} className="bg-white border border-charcoal/20 px-4 py-3 font-body text-sm text-charcoal placeholder:text-muted/60 focus:border-midnight outline-none" />
                    <input type="text" placeholder="Special Requests (optional)" value={resNotes} onChange={(e) => setResNotes(e.target.value)} className="bg-white border border-charcoal/20 px-4 py-3 font-body text-sm text-charcoal placeholder:text-muted/60 focus:border-midnight outline-none" />
                  </div>
                </div>

                {/* Reserve Button + Contact Link */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-charcoal/10 pt-8">
                  <div>
                    <p className="font-body text-xs text-muted">
                      {formattedDate} &middot; {partySize} {partySize === 1 ? "Guest" : "Guests"} &middot; {selectedTime} &middot; {seating}
                    </p>
                    <Link href="/contact" className="font-body text-xs text-gold hover:underline mt-1 inline-block">
                      Have a question? Contact us instead
                    </Link>
                  </div>
                  <button onClick={handleReserve} className="w-full sm:w-auto bg-midnight text-ivory px-12 py-4 font-body text-sm uppercase tracking-[0.2em] hover:bg-midnight/90 transition-colors">
                    Reserve
                  </button>
                </div>
              </div>
            </FadeUp>
          ) : (
            <FadeUp>
              <div className="text-center py-16">
                <div className="w-20 h-20 mx-auto rounded-full border-2 border-gold flex items-center justify-center mb-6">
                  <svg className="w-10 h-10 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="font-display text-3xl text-charcoal mb-3">Reservation Confirmed</h2>
                <p className="font-body text-muted mb-1">{formattedDate} at {selectedTime}</p>
                <p className="font-body text-muted mb-1">{partySize} {partySize === 1 ? "Guest" : "Guests"} &middot; {seating} Seating</p>
                <p className="font-body text-muted mb-6">{resName} &middot; {resPhone}</p>
                <p className="font-body text-sm text-muted max-w-md mx-auto mb-8">
                  We&apos;ll see you at Marc&apos;s Cuisine! Call{" "}
                  <a href={`tel:${restaurantInfo.phone}`} className="text-gold hover:underline">{restaurantInfo.phone}</a> to modify.
                </p>
                <button onClick={() => setSuccess(false)} className="font-body text-xs uppercase tracking-[0.2em] text-midnight border border-midnight px-8 py-3 hover:bg-midnight hover:text-ivory transition-colors">
                  Make Another Reservation
                </button>
              </div>
            </FadeUp>
          )}
        </div>
      </section>
    </>
  );
}
