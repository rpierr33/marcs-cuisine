import Image from "next/image";
import Link from "next/link";
import FadeUp from "@/components/public/FadeUp";
import {
  menuItems,
  events,
  testimonials,
  services,
  restaurantInfo,
} from "@/lib/data";
import { formatPrice } from "@/lib/utils";

const featuredDishes = menuItems.filter((item) => item.featured).slice(0, 3);
const upcomingEvents = events.filter((e) => !e.isPast).slice(0, 2);
const featuredServices = services.slice(0, 3);
const featuredTestimonials = testimonials.slice(0, 3);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: restaurantInfo.name,
  description:
    "Luxury Haitian fine dining restaurant offering authentic Haitian cuisine in a refined atmosphere.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  telephone: restaurantInfo.phone,
  email: restaurantInfo.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "1201 NE 38th St",
    addressLocality: "Oakland Park",
    addressRegion: "FL",
    postalCode: "33334",
    addressCountry: "US",
  },
  servesCuisine: ["Haitian", "Caribbean", "Fine Dining"],
  priceRange: "$$$",
  image: "/images/food-spread.jpg",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday"],
      opens: "17:00",
      closes: "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday", "Saturday"],
      opens: "17:00",
      closes: "23:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "12:00",
      closes: "21:00",
    },
  ],
};

export default function HomePage() {
  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url(/images/food-spread.jpg)",
            backgroundAttachment: "fixed",
          }}
        />
        <div className="absolute inset-0 bg-midnight/70" />
        <div className="relative z-10 text-center px-6">
          <FadeUp>
            <h1 className="font-display text-6xl md:text-8xl text-ivory mb-4">
              Marc&apos;s Cuisine
            </h1>
            <p className="font-display text-xl md:text-2xl text-gold tracking-wide mb-10">
              The Art of Haitian Fine Dining
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/reservations"
                className="border border-gold text-gold px-8 py-3 text-sm tracking-widest uppercase font-body hover:bg-gold hover:text-midnight transition-colors duration-300"
              >
                Reserve a Table
              </Link>
              <Link
                href="/menu"
                className="border border-gold text-gold px-8 py-3 text-sm tracking-widest uppercase font-body hover:bg-gold hover:text-midnight transition-colors duration-300"
              >
                View Menu
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ───────────────────────── Our Story ───────────────────────── */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <p className="text-gold text-sm tracking-widest uppercase font-body mb-4">
                  Our Story
                </p>
                <h2 className="font-display text-4xl md:text-5xl text-midnight mb-8 leading-tight">
                  Where Heritage Meets Haute Cuisine
                </h2>
                <p className="font-body text-charcoal leading-relaxed mb-6">
                  Marc&apos;s Cuisine was born from a singular conviction: that
                  Haitian food belongs in the conversation of great world
                  cuisines. Founded by Chef Marc Beauchamp, a Port-au-Prince
                  native who trained in Paris and New York, the restaurant is
                  both a homecoming and a declaration.
                </p>
                <p className="font-body text-charcoal leading-relaxed">
                  We source our ingredients with obsessive care: black djon djon
                  mushrooms flown in from the northern provinces, Scotch bonnet
                  peppers grown by a Haitian family farm in South Florida, fresh
                  conch sourced daily from the Keys.
                </p>
              </div>
              <div className="relative">
                <div className="border-2 border-gold p-1">
                  <Image
                    src="/images/logo-wall.jpg"
                    alt="Marc's Cuisine interior"
                    width={640}
                    height={480}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ───────────────────── Signature Dishes ───────────────────── */}
      <section className="bg-midnight py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-16">
              <p className="text-gold text-sm tracking-widest uppercase font-body mb-4">
                From Our Kitchen
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-ivory">
                Signature Dishes
              </h2>
            </div>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredDishes.map((dish, i) => (
              <FadeUp key={dish.id} delay={i * 100}>
                <div className="bg-midnight border-t-2 border-gold group">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={dish.imageUrl}
                      alt={dish.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-display text-2xl text-ivory">
                        {dish.name}
                      </h3>
                      <span className="font-body text-gold text-lg">
                        {formatPrice(dish.price)}
                      </span>
                    </div>
                    <p className="font-body text-muted text-sm leading-relaxed line-clamp-3">
                      {dish.description}
                    </p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
          <FadeUp delay={300}>
            <div className="text-center mt-12">
              <Link
                href="/menu"
                className="inline-block border border-gold text-gold px-8 py-3 text-sm tracking-widest uppercase font-body hover:bg-gold hover:text-midnight transition-colors duration-300"
              >
                View Full Menu
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ──────────────────── Upcoming Events ──────────────────── */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-16">
              <p className="text-gold text-sm tracking-widest uppercase font-body mb-4">
                What&apos;s Happening
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-midnight">
                Upcoming Events
              </h2>
            </div>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {upcomingEvents.map((event, i) => (
              <FadeUp key={event.id} delay={i * 100}>
                <div className="group">
                  <div className="relative h-72 overflow-hidden mb-6">
                    <Image
                      src={event.imageUrl}
                      alt={event.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <p className="text-gold text-sm tracking-widest uppercase font-body mb-2">
                    {event.date} &middot; {event.time}
                  </p>
                  <h3 className="font-display text-3xl text-midnight mb-3">
                    {event.title}
                  </h3>
                  <p className="font-body text-charcoal leading-relaxed mb-4 line-clamp-3">
                    {event.description}
                  </p>
                  <Link
                    href="/events"
                    className="inline-block text-gold text-sm tracking-widest uppercase font-body border-b border-gold pb-0.5 hover:text-crimson hover:border-crimson transition-colors duration-300"
                  >
                    Learn More
                  </Link>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────────── Services ──────────────────────── */}
      <section className="bg-midnight py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-16">
              <p className="text-gold text-sm tracking-widest uppercase font-body mb-4">
                Beyond the Table
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-ivory">
                Our Services
              </h2>
            </div>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service, i) => (
              <FadeUp key={service.title} delay={i * 100}>
                <div className="border border-gold/20 p-8 text-center hover:border-gold transition-colors duration-300">
                  <span className="text-4xl mb-6 block">{service.icon}</span>
                  <h3 className="font-display text-2xl text-gold mb-4">
                    {service.title}
                  </h3>
                  <p className="font-body text-muted text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────── Testimonials ─────────────────── */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl md:text-5xl text-midnight">
                What Our Guests Say
              </h2>
            </div>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredTestimonials.map((t, i) => (
              <FadeUp key={t.author} delay={i * 100}>
                <div className="text-center">
                  <span className="font-display text-6xl text-gold leading-none block mb-4">
                    &ldquo;
                  </span>
                  <p className="font-display text-lg italic text-charcoal leading-relaxed mb-6">
                    {t.quote}
                  </p>
                  <div className="flex justify-center gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <svg
                        key={idx}
                        className="w-4 h-4 text-gold fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                      </svg>
                    ))}
                  </div>
                  <p className="font-body text-midnight font-medium text-sm">
                    {t.author}
                  </p>
                  <p className="font-body text-muted text-xs">{t.location}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────── CTA Banner ───────────────────── */}
      <section className="bg-midnight py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <FadeUp>
            <h2 className="font-display text-4xl md:text-5xl text-gold mb-8">
              Experience Haiti on Every Plate
            </h2>
            <Link
              href="/order"
              className="inline-block border border-gold text-gold px-10 py-4 text-sm tracking-widest uppercase font-body hover:bg-gold hover:text-midnight transition-colors duration-300"
            >
              Order Online
            </Link>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
