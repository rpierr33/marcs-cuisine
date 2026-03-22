"use client";

import { useState } from "react";
import Link from "next/link";
import FadeUp from "@/components/public/FadeUp";
import { restaurantInfo } from "@/lib/data";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", subject: "", message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess(false);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, subject: formData.subject || "General Inquiry" }),
      });
      if (!res.ok) throw new Error("Something went wrong.");
      setSuccess(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch {
      setError("Failed to send. Please call us directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-midnight pt-36 lg:pt-44 pb-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <FadeUp>
            <p className="text-gold text-sm tracking-widest uppercase font-body mb-4">Get in Touch</p>
            <h1 className="font-display text-5xl md:text-7xl text-ivory mb-6">Contact Us</h1>
            <p className="font-body text-muted text-lg max-w-2xl mx-auto mb-8">
              Questions, feedback, or special requests — we&apos;d love to hear from you.
            </p>
            <Link
              href="/reservations"
              className="inline-block font-body text-[11px] uppercase tracking-[0.2em] text-gold border border-gold/40 px-8 py-3 hover:bg-gold hover:text-midnight transition-colors duration-300"
            >
              Looking to reserve a table?
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* Form + Info */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact Form */}
            <FadeUp>
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="font-display text-3xl text-charcoal mb-6">Send Us a Message</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text" placeholder="Name *" required
                    value={formData.name}
                    onChange={(e) => setFormData(p => ({ ...p, name: e.target.value }))}
                    className="bg-white border border-charcoal/20 px-4 py-3 font-body text-sm text-charcoal placeholder:text-muted/60 focus:border-gold outline-none"
                  />
                  <input
                    type="email" placeholder="Email *" required
                    value={formData.email}
                    onChange={(e) => setFormData(p => ({ ...p, email: e.target.value }))}
                    className="bg-white border border-charcoal/20 px-4 py-3 font-body text-sm text-charcoal placeholder:text-muted/60 focus:border-gold outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="tel" placeholder="Phone"
                    value={formData.phone}
                    onChange={(e) => setFormData(p => ({ ...p, phone: e.target.value }))}
                    className="bg-white border border-charcoal/20 px-4 py-3 font-body text-sm text-charcoal placeholder:text-muted/60 focus:border-gold outline-none"
                  />
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData(p => ({ ...p, subject: e.target.value }))}
                    className="bg-white border border-charcoal/20 px-4 py-3 font-body text-sm text-charcoal focus:border-gold outline-none appearance-none"
                  >
                    <option value="">Select Subject</option>
                    <option>General Inquiry</option>
                    <option>Private Event</option>
                    <option>Catering</option>
                    <option>Feedback</option>
                    <option>Other</option>
                  </select>
                </div>
                <textarea
                  placeholder="Message *" required rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData(p => ({ ...p, message: e.target.value }))}
                  className="w-full bg-white border border-charcoal/20 px-4 py-3 font-body text-sm text-charcoal placeholder:text-muted/60 focus:border-gold outline-none resize-none"
                />
                <button
                  type="submit" disabled={submitting}
                  className="w-full bg-gold text-midnight py-3.5 text-sm tracking-[0.2em] uppercase font-body hover:bg-gold/90 transition-colors disabled:opacity-50"
                >
                  {submitting ? "Sending..." : "Send Message"}
                </button>
                {success && (
                  <p className="font-body text-sm text-green-700 bg-green-50 border border-green-200 px-4 py-3">
                    Thank you! We&apos;ll be in touch shortly.
                  </p>
                )}
                {error && (
                  <p className="font-body text-sm text-crimson bg-crimson/5 border border-crimson/20 px-4 py-3">{error}</p>
                )}
              </form>
            </FadeUp>

            {/* Contact Info */}
            <FadeUp delay={150}>
              <div className="bg-midnight p-8 lg:p-10 space-y-8">
                <h2 className="font-display text-3xl text-ivory">Visit Us</h2>

                <div>
                  <p className="font-body text-xs uppercase tracking-wider text-gold mb-1">Address</p>
                  <p className="font-body text-sm text-ivory/80">{restaurantInfo.address}</p>
                </div>

                <div>
                  <p className="font-body text-xs uppercase tracking-wider text-gold mb-1">Call to Place Order</p>
                  <a href={`tel:${restaurantInfo.phone}`} className="font-display text-2xl text-ivory hover:text-gold transition-colors">
                    {restaurantInfo.phone}
                  </a>
                </div>

                <div>
                  <p className="font-body text-xs uppercase tracking-wider text-gold mb-1">Email</p>
                  <a href={`mailto:${restaurantInfo.email}`} className="font-body text-sm text-ivory/80 hover:text-gold transition-colors">
                    {restaurantInfo.email}
                  </a>
                </div>

                <div>
                  <p className="font-body text-xs uppercase tracking-wider text-gold mb-2">Hours</p>
                  <div className="space-y-1">
                    {Object.entries(restaurantInfo.hours).map(([day, hours]) => (
                      <div key={day} className="flex justify-between font-body text-sm">
                        <span className="text-ivory/80">{day}</span>
                        <span className="text-ivory/60">{hours}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-body text-xs uppercase tracking-wider text-gold mb-3">Follow Us</p>
                  <div className="flex gap-4">
                    <a href={restaurantInfo.social.instagram} target="_blank" rel="noopener noreferrer" className="font-body text-xs text-ivory/70 hover:text-gold transition-colors">Instagram</a>
                    <a href={restaurantInfo.social.tiktok} target="_blank" rel="noopener noreferrer" className="font-body text-xs text-ivory/70 hover:text-gold transition-colors">TikTok</a>
                    <a href={restaurantInfo.social.facebook} target="_blank" rel="noopener noreferrer" className="font-body text-xs text-ivory/70 hover:text-gold transition-colors">Facebook</a>
                  </div>
                </div>

                {/* Map */}
                <div className="border border-gold/20 overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.5!2d-80.1288!3d26.1608!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9014c1e07e8f7%3A0x1234567890!2s1201+NE+38th+St%2C+Oakland+Park%2C+FL+33334!5e0!3m2!1sen!2sus!4v1"
                    width="100%" height="200" style={{ border: 0 }}
                    allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                    title="Marc's Cuisine Location" className="w-full"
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
