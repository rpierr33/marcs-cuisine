"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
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

type Tab = "reserve" | "contact";

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState<Tab>("reserve");

  // Reservation state
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [partySize, setPartySize] = useState(2);
  const [preferredTime, setPreferredTime] = useState("6:30 PM");
  const [selectedTime, setSelectedTime] = useState("6:30 PM");
  const [seating, setSeating] = useState("Standard");
  const [resName, setResName] = useState("");
  const [resEmail, setResEmail] = useState("");
  const [resPhone, setResPhone] = useState("");
  const [resNotes, setResNotes] = useState("");
  const [resSuccess, setResSuccess] = useState(false);

  // Contact form state
  const [contactData, setContactData] = useState({
    name: "", email: "", phone: "", subject: "", message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactError, setContactError] = useState("");

  // Available times based on preferred time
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
    setResSuccess(true);
  }

  async function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setContactError("");
    setContactSuccess(false);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...contactData, subject: contactData.subject || "General Inquiry" }),
      });
      if (!res.ok) throw new Error("Something went wrong.");
      setContactSuccess(true);
      setContactData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch {
      setContactError("Failed to send. Please call us directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* Hero with food image */}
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
            Marc&apos;s Cuisine
          </h1>
        </div>
      </section>

      {/* Tabs */}
      <div className="bg-cream border-b border-charcoal/10">
        <div className="max-w-3xl mx-auto px-6">
          <div className="flex">
            <button
              onClick={() => setActiveTab("reserve")}
              className={`px-6 py-4 font-body text-sm tracking-wide transition-colors border-b-2 ${
                activeTab === "reserve"
                  ? "border-midnight text-midnight font-medium"
                  : "border-transparent text-muted hover:text-charcoal"
              }`}
            >
              Reserve a Table
            </button>
            <button
              onClick={() => setActiveTab("contact")}
              className={`px-6 py-4 font-body text-sm tracking-wide transition-colors border-b-2 ${
                activeTab === "contact"
                  ? "border-midnight text-midnight font-medium"
                  : "border-transparent text-muted hover:text-charcoal"
              }`}
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <section className="bg-cream py-12 lg:py-16 min-h-[60vh]">
        <div className="max-w-3xl mx-auto px-6">
          {activeTab === "reserve" && !resSuccess && (
            <FadeUp>
              <div className="space-y-8">
                {/* Reservation Details Header */}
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

                {/* Date / Party Size / Time Selectors */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Date */}
                  <div className="bg-white border border-charcoal/10 p-4 flex items-center gap-3">
                    <svg className="w-5 h-5 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                    </svg>
                    <div className="flex-1">
                      <p className="font-body text-[10px] text-muted uppercase tracking-wider">Date</p>
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        min={new Date().toISOString().split("T")[0]}
                        className="font-body text-sm text-charcoal font-medium bg-transparent outline-none w-full"
                      />
                    </div>
                  </div>

                  {/* Party Size */}
                  <div className="bg-white border border-charcoal/10 p-4 flex items-center gap-3">
                    <svg className="w-5 h-5 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                    </svg>
                    <div className="flex-1">
                      <p className="font-body text-[10px] text-muted uppercase tracking-wider">Party Size</p>
                      <select
                        value={partySize}
                        onChange={(e) => setPartySize(Number(e.target.value))}
                        className="font-body text-sm text-charcoal font-medium bg-transparent outline-none w-full appearance-none"
                      >
                        {partySizes.map((n) => (
                          <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Preferred Time */}
                  <div className="bg-white border border-charcoal/10 p-4 flex items-center gap-3">
                    <svg className="w-5 h-5 text-muted shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div className="flex-1">
                      <p className="font-body text-[10px] text-muted uppercase tracking-wider">Preferred Time</p>
                      <select
                        value={preferredTime}
                        onChange={(e) => {
                          setPreferredTime(e.target.value);
                          setSelectedTime(e.target.value);
                        }}
                        className="font-body text-sm text-charcoal font-medium bg-transparent outline-none w-full appearance-none"
                      >
                        {timeSlots.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Available Times */}
                <div>
                  <h3 className="font-body text-sm font-medium text-charcoal mb-4">
                    Select From Available Times
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {availableTimes.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`px-5 py-3 font-body text-sm transition-colors ${
                          selectedTime === time
                            ? "bg-midnight text-ivory"
                            : "bg-white border border-charcoal/20 text-charcoal hover:border-midnight"
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Seating Options */}
                <div>
                  <h3 className="font-body text-sm font-medium text-charcoal mb-4">
                    Seating Options
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {seatingOptions.map((opt) => (
                      <label key={opt} className="flex items-center gap-2 cursor-pointer" onClick={() => setSeating(opt)}>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                          seating === opt ? "border-midnight" : "border-charcoal/30"
                        }`}>
                          {seating === opt && <div className="w-2.5 h-2.5 rounded-full bg-midnight" />}
                        </div>
                        <span className="font-body text-sm text-charcoal">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Guest Info */}
                <div className="border-t border-charcoal/10 pt-8 space-y-4">
                  <h3 className="font-body text-sm font-medium text-charcoal mb-2">
                    Guest Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Full Name *"
                      value={resName}
                      onChange={(e) => setResName(e.target.value)}
                      required
                      className="bg-white border border-charcoal/20 px-4 py-3 font-body text-sm text-charcoal placeholder:text-muted/60 focus:border-midnight outline-none"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number *"
                      value={resPhone}
                      onChange={(e) => setResPhone(e.target.value)}
                      required
                      className="bg-white border border-charcoal/20 px-4 py-3 font-body text-sm text-charcoal placeholder:text-muted/60 focus:border-midnight outline-none"
                    />
                    <input
                      type="email"
                      placeholder="Email (optional)"
                      value={resEmail}
                      onChange={(e) => setResEmail(e.target.value)}
                      className="bg-white border border-charcoal/20 px-4 py-3 font-body text-sm text-charcoal placeholder:text-muted/60 focus:border-midnight outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Special Requests (optional)"
                      value={resNotes}
                      onChange={(e) => setResNotes(e.target.value)}
                      className="bg-white border border-charcoal/20 px-4 py-3 font-body text-sm text-charcoal placeholder:text-muted/60 focus:border-midnight outline-none"
                    />
                  </div>
                </div>

                {/* Reserve Button */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-charcoal/10 pt-8">
                  <p className="font-body text-xs text-muted">
                    {formattedDate} &middot; {partySize} {partySize === 1 ? "Guest" : "Guests"} &middot; {selectedTime} &middot; {seating}
                  </p>
                  <button
                    onClick={handleReserve}
                    className="w-full sm:w-auto bg-midnight text-ivory px-12 py-4 font-body text-sm uppercase tracking-[0.2em] hover:bg-midnight/90 transition-colors"
                  >
                    Reserve
                  </button>
                </div>
              </div>
            </FadeUp>
          )}

          {/* Reservation Success */}
          {activeTab === "reserve" && resSuccess && (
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
                  We&apos;ll see you at Marc&apos;s Cuisine! If you need to modify your reservation, call us at{" "}
                  <a href={`tel:${restaurantInfo.phone}`} className="text-gold hover:underline">{restaurantInfo.phone}</a>.
                </p>
                <button
                  onClick={() => setResSuccess(false)}
                  className="font-body text-xs uppercase tracking-[0.2em] text-midnight border border-midnight px-8 py-3 hover:bg-midnight hover:text-ivory transition-colors"
                >
                  Make Another Reservation
                </button>
              </div>
            </FadeUp>
          )}

          {/* Contact Tab */}
          {activeTab === "contact" && (
            <FadeUp>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Form */}
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <h2 className="font-display text-2xl text-charcoal mb-4">Get in Touch</h2>
                  <input
                    type="text"
                    placeholder="Name *"
                    required
                    value={contactData.name}
                    onChange={(e) => setContactData(p => ({ ...p, name: e.target.value }))}
                    className="w-full bg-white border border-charcoal/20 px-4 py-3 font-body text-sm text-charcoal placeholder:text-muted/60 focus:border-midnight outline-none"
                  />
                  <input
                    type="email"
                    placeholder="Email *"
                    required
                    value={contactData.email}
                    onChange={(e) => setContactData(p => ({ ...p, email: e.target.value }))}
                    className="w-full bg-white border border-charcoal/20 px-4 py-3 font-body text-sm text-charcoal placeholder:text-muted/60 focus:border-midnight outline-none"
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    value={contactData.phone}
                    onChange={(e) => setContactData(p => ({ ...p, phone: e.target.value }))}
                    className="w-full bg-white border border-charcoal/20 px-4 py-3 font-body text-sm text-charcoal placeholder:text-muted/60 focus:border-midnight outline-none"
                  />
                  <select
                    value={contactData.subject}
                    onChange={(e) => setContactData(p => ({ ...p, subject: e.target.value }))}
                    className="w-full bg-white border border-charcoal/20 px-4 py-3 font-body text-sm text-charcoal focus:border-midnight outline-none appearance-none"
                  >
                    <option value="">Select Subject</option>
                    <option>General Inquiry</option>
                    <option>Private Event</option>
                    <option>Catering</option>
                    <option>Feedback</option>
                    <option>Other</option>
                  </select>
                  <textarea
                    placeholder="Message *"
                    required
                    rows={4}
                    value={contactData.message}
                    onChange={(e) => setContactData(p => ({ ...p, message: e.target.value }))}
                    className="w-full bg-white border border-charcoal/20 px-4 py-3 font-body text-sm text-charcoal placeholder:text-muted/60 focus:border-midnight outline-none resize-none"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-midnight text-ivory py-3.5 text-sm tracking-[0.2em] uppercase font-body hover:bg-midnight/90 transition-colors disabled:opacity-50"
                  >
                    {submitting ? "Sending..." : "Send Message"}
                  </button>
                  {contactSuccess && (
                    <p className="font-body text-sm text-green-700 bg-green-50 border border-green-200 px-4 py-3">
                      Thank you! We&apos;ll be in touch shortly.
                    </p>
                  )}
                  {contactError && (
                    <p className="font-body text-sm text-crimson bg-crimson/5 border border-crimson/20 px-4 py-3">
                      {contactError}
                    </p>
                  )}
                </form>

                {/* Contact Info */}
                <div className="space-y-6">
                  <h2 className="font-display text-2xl text-charcoal mb-4">Visit Us</h2>
                  <div>
                    <p className="font-body text-xs uppercase tracking-wider text-muted mb-1">Address</p>
                    <p className="font-body text-sm text-charcoal">{restaurantInfo.address}</p>
                  </div>
                  <div>
                    <p className="font-body text-xs uppercase tracking-wider text-muted mb-1">Phone</p>
                    <a href={`tel:${restaurantInfo.phone}`} className="font-body text-sm text-charcoal hover:text-gold transition-colors">
                      {restaurantInfo.phone}
                    </a>
                  </div>
                  <div>
                    <p className="font-body text-xs uppercase tracking-wider text-muted mb-1">Email</p>
                    <a href={`mailto:${restaurantInfo.email}`} className="font-body text-sm text-charcoal hover:text-gold transition-colors">
                      {restaurantInfo.email}
                    </a>
                  </div>
                  <div>
                    <p className="font-body text-xs uppercase tracking-wider text-muted mb-1">Hours</p>
                    <div className="space-y-1">
                      {Object.entries(restaurantInfo.hours).map(([day, hours]) => (
                        <div key={day} className="flex justify-between font-body text-sm">
                          <span className="text-charcoal">{day}</span>
                          <span className="text-muted">{hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="font-body text-xs uppercase tracking-wider text-muted mb-2">Follow Us</p>
                    <div className="flex gap-3">
                      <a href={restaurantInfo.social.instagram} target="_blank" rel="noopener noreferrer" className="font-body text-xs text-charcoal hover:text-gold transition-colors">Instagram</a>
                      <span className="text-muted">|</span>
                      <a href={restaurantInfo.social.tiktok} target="_blank" rel="noopener noreferrer" className="font-body text-xs text-charcoal hover:text-gold transition-colors">TikTok</a>
                      <span className="text-muted">|</span>
                      <a href={restaurantInfo.social.facebook} target="_blank" rel="noopener noreferrer" className="font-body text-xs text-charcoal hover:text-gold transition-colors">Facebook</a>
                    </div>
                  </div>
                  {/* Map */}
                  <div className="border border-charcoal/10 overflow-hidden">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.5!2d-80.1288!3d26.1608!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9014c1e07e8f7%3A0x1234567890!2s1201+NE+38th+St%2C+Oakland+Park%2C+FL+33334!5e0!3m2!1sen!2sus!4v1"
                      width="100%"
                      height="200"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Marc's Cuisine Location"
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            </FadeUp>
          )}
        </div>
      </section>
    </>
  );
}
