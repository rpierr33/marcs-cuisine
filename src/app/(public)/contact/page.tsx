"use client";

import { useState } from "react";

import FadeUp from "@/components/public/FadeUp";
import { restaurantInfo } from "@/lib/data";

const subjectOptions = [
  "General Inquiry",
  "Reservation",
  "Private Event",
  "Catering",
  "Other",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    preferredDate: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess(false);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Something went wrong. Please try again.");

      setSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        preferredDate: "",
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="bg-midnight pt-36 lg:pt-44 pb-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <FadeUp>
            <p className="text-gold text-sm tracking-widest uppercase font-body mb-4">
              Get in Touch
            </p>
            <h1 className="font-display text-5xl md:text-7xl text-ivory mb-6">
              Contact Us
            </h1>
            <p className="font-body text-muted text-lg max-w-2xl mx-auto">
              We&apos;d love to hear from you
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ─────────────────── Form + Info ─────────────────── */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left — Contact Form */}
            <FadeUp>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs uppercase tracking-wide font-body text-charcoal mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-cream border border-charcoal/30 px-4 py-3 font-body text-sm text-charcoal focus:border-gold focus:outline-none transition-colors"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs uppercase tracking-wide font-body text-charcoal mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-cream border border-charcoal/30 px-4 py-3 font-body text-sm text-charcoal focus:border-gold focus:outline-none transition-colors"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs uppercase tracking-wide font-body text-charcoal mb-2"
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-cream border border-charcoal/30 px-4 py-3 font-body text-sm text-charcoal focus:border-gold focus:outline-none transition-colors"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs uppercase tracking-wide font-body text-charcoal mb-2"
                  >
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-cream border border-charcoal/30 px-4 py-3 font-body text-sm text-charcoal focus:border-gold focus:outline-none transition-colors appearance-none"
                  >
                    <option value="" disabled>
                      Select a subject
                    </option>
                    {subjectOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs uppercase tracking-wide font-body text-charcoal mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-cream border border-charcoal/30 px-4 py-3 font-body text-sm text-charcoal focus:border-gold focus:outline-none transition-colors resize-none"
                  />
                </div>

                {/* Preferred Date */}
                <div>
                  <label
                    htmlFor="preferredDate"
                    className="block text-xs uppercase tracking-wide font-body text-charcoal mb-2"
                  >
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    id="preferredDate"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    className="w-full bg-cream border border-charcoal/30 px-4 py-3 font-body text-sm text-charcoal focus:border-gold focus:outline-none transition-colors"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gold text-midnight py-3.5 text-sm tracking-widest uppercase font-body hover:bg-gold/90 transition-colors duration-300 disabled:opacity-50"
                >
                  {submitting ? "Sending..." : "Send Message"}
                </button>

                {/* Success / Error */}
                {success && (
                  <div className="border border-gold/30 bg-gold/5 px-4 py-3">
                    <p className="font-body text-sm text-charcoal">
                      Thank you for reaching out. We&apos;ll be in touch
                      shortly.
                    </p>
                  </div>
                )}
                {error && (
                  <div className="border border-crimson/30 bg-crimson/5 px-4 py-3">
                    <p className="font-body text-sm text-crimson">{error}</p>
                  </div>
                )}
              </form>
            </FadeUp>

            {/* Right — Contact Info Card */}
            <FadeUp delay={150}>
              <div className="bg-midnight p-8 lg:p-10">
                <h2 className="font-display text-3xl text-ivory mb-8">
                  Visit Us
                </h2>

                <div className="space-y-6 mb-10">
                  {/* Address */}
                  <div>
                    <p className="text-xs uppercase tracking-wide font-body text-gold mb-1">
                      Address
                    </p>
                    <p className="font-body text-ivory/80 text-sm leading-relaxed">
                      {restaurantInfo.address}
                    </p>
                  </div>

                  {/* Phone */}
                  <div>
                    <p className="text-xs uppercase tracking-wide font-body text-gold mb-1">
                      Phone
                    </p>
                    <a
                      href={`tel:${restaurantInfo.phone}`}
                      className="font-body text-ivory/80 text-sm hover:text-gold transition-colors"
                    >
                      {restaurantInfo.phone}
                    </a>
                  </div>

                  {/* Email */}
                  <div>
                    <p className="text-xs uppercase tracking-wide font-body text-gold mb-1">
                      Email
                    </p>
                    <a
                      href={`mailto:${restaurantInfo.email}`}
                      className="font-body text-ivory/80 text-sm hover:text-gold transition-colors"
                    >
                      {restaurantInfo.email}
                    </a>
                  </div>

                  {/* Hours */}
                  <div>
                    <p className="text-xs uppercase tracking-wide font-body text-gold mb-2">
                      Hours
                    </p>
                    <div className="space-y-1">
                      {Object.entries(restaurantInfo.hours).map(
                        ([day, hours]) => (
                          <div
                            key={day}
                            className="flex justify-between font-body text-sm"
                          >
                            <span className="text-ivory/80">{day}</span>
                            <span className="text-ivory/60">{hours}</span>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>

                {/* Location Image */}
                <div className="border border-gold/20 overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.5!2d-80.1288!3d26.1608!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9014c1e07e8f7%3A0x1234567890!2s1201+NE+38th+St%2C+Oakland+Park%2C+FL+33334!5e0!3m2!1sen!2sus!4v1"
                    width="100%"
                    height="250"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Marc's Cuisine Location"
                    className="w-full"
                  />
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  );
}
