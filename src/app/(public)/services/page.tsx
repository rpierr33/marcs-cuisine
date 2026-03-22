import Image from "next/image";
import Link from "next/link";
import FadeUp from "@/components/public/FadeUp";
import { services } from "@/lib/data";

export const metadata = {
  title: "Services",
};

export default function ServicesPage() {
  return (
    <>
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="bg-midnight pt-36 lg:pt-44 pb-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <FadeUp>
            <p className="text-gold text-sm tracking-widest uppercase font-body mb-4">
              Beyond the Table
            </p>
            <h1 className="font-display text-5xl md:text-7xl text-ivory mb-6">
              Our Services
            </h1>
            <p className="font-body text-muted text-lg max-w-2xl mx-auto">
              Bespoke culinary experiences for every occasion
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ───────────────────── Services Grid ───────────────────── */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {services.map((service, i) => (
              <FadeUp key={service.title} delay={i * 100}>
                <div className="group border border-gold/10 overflow-hidden">
                  <div className="relative h-80 overflow-hidden">
                    <Image
                      src={service.imageUrl}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-8">
                    <h3 className="font-display text-3xl text-midnight mb-4">
                      {service.title}
                    </h3>
                    <p className="font-body text-charcoal text-sm leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <div className="w-12 h-[1px] bg-gold mb-6" />
                    <Link
                      href="/contact"
                      className="inline-block text-gold text-xs tracking-widest uppercase font-body border-b border-gold pb-0.5 hover:text-crimson hover:border-crimson transition-colors duration-300"
                    >
                      Inquire
                    </Link>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── CTA ───────────────────────── */}
      <section className="bg-midnight py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <FadeUp>
            <h2 className="font-display text-4xl md:text-5xl text-gold mb-6">
              Let Us Create Something Special
            </h2>
            <p className="font-body text-muted text-lg max-w-xl mx-auto mb-10">
              Whether it&apos;s an intimate dinner for ten or a celebration for
              three hundred, our team is ready to craft an unforgettable
              experience.
            </p>
            <Link
              href="/contact"
              className="inline-block border border-gold text-gold px-10 py-4 text-sm tracking-widest uppercase font-body hover:bg-gold hover:text-midnight transition-colors duration-300"
            >
              Contact Our Events Team
            </Link>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
