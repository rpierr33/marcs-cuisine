import Image from "next/image";
import Link from "next/link";
import FadeUp from "@/components/public/FadeUp";
import { events } from "@/lib/data";

export const metadata = {
  title: "Events",
};

const upcomingEvents = events.filter((e) => !e.isPast);
const pastEvents = events.filter((e) => e.isPast);

export default function EventsPage() {
  return (
    <>
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="bg-midnight pt-36 lg:pt-44 pb-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <FadeUp>
            <p className="text-gold text-sm tracking-widest uppercase font-body mb-4">
              Experience
            </p>
            <h1 className="font-display text-5xl md:text-7xl text-ivory mb-6">
              Events &amp; Gatherings
            </h1>
            <p className="font-body text-muted text-lg max-w-2xl mx-auto">
              Where culture, cuisine, and community converge
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ───────────────────── Upcoming Events ───────────────────── */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-16">
              <p className="text-gold text-sm tracking-widest uppercase font-body mb-4">
                Coming Soon
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-midnight">
                Upcoming Events
              </h2>
            </div>
          </FadeUp>

          {upcomingEvents.length === 0 ? (
            <FadeUp>
              <p className="text-center font-body text-charcoal">
                No upcoming events at this time. Check back soon.
              </p>
            </FadeUp>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {upcomingEvents.map((event, i) => (
                <FadeUp key={event.id} delay={i * 100}>
                  <div className="group border border-gold/10 overflow-hidden">
                    <div className="relative h-72 overflow-hidden">
                      <Image
                        src={event.imageUrl}
                        alt={event.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-8">
                      <p className="text-gold text-xs tracking-widest uppercase font-body mb-3">
                        {event.date} &middot; {event.time}
                      </p>
                      <h3 className="font-display text-3xl text-midnight mb-3">
                        {event.title}
                      </h3>
                      <p className="font-body text-charcoal text-sm leading-relaxed mb-6">
                        {event.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="inline-block font-body text-xs tracking-wider uppercase text-muted border border-muted/30 px-3 py-1">
                          {event.capacity} Seats
                        </span>
                        <Link
                          href="/contact"
                          className="inline-block bg-gold text-midnight px-6 py-2.5 text-xs tracking-widest uppercase font-body hover:bg-gold/90 transition-colors duration-300"
                        >
                          RSVP
                        </Link>
                      </div>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ───────────────────── Past Events ───────────────────── */}
      <section className="bg-midnight py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-16">
              <p className="text-gold text-sm tracking-widest uppercase font-body mb-4">
                Looking Back
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-ivory">
                Past Events
              </h2>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {pastEvents.map((event, i) => (
              <FadeUp key={event.id} delay={i * 100}>
                <div className="group border border-gold/10 overflow-hidden opacity-80">
                  <div className="relative h-72 overflow-hidden">
                    <Image
                      src={event.imageUrl}
                      alt={event.title}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                  <div className="p-8">
                    <p className="text-gold/60 text-xs tracking-widest uppercase font-body mb-3">
                      {event.date} &middot; {event.time}
                    </p>
                    <h3 className="font-display text-3xl text-ivory/80 mb-3">
                      {event.title}
                    </h3>
                    <p className="font-body text-muted text-sm leading-relaxed mb-6">
                      {event.description}
                    </p>
                    <span className="inline-block text-gold/50 text-xs tracking-widest uppercase font-body border-b border-gold/30 pb-0.5">
                      View Gallery
                    </span>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
