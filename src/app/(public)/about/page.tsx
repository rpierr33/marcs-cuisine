import Image from "next/image";
import FadeUp from "@/components/public/FadeUp";

export const metadata = {
  title: "About",
};

const values = [
  {
    title: "Quality",
    description:
      "Every ingredient is sourced with obsessive care. We refuse shortcuts. From djon djon mushrooms flown in from Haiti's northern provinces to conch pulled fresh from the Keys, our standards are non-negotiable.",
  },
  {
    title: "Heritage",
    description:
      "Haitian cuisine carries centuries of history — African, Taino, French, Spanish. We honor every layer of that legacy, presenting dishes that respect tradition while pushing the craft forward.",
  },
  {
    title: "Community",
    description:
      "Marc's Cuisine exists to serve the community that raised us. We hire locally, source from Haitian farmers in South Florida, and create a space where every guest feels like family.",
  },
];

const awards = [
  "Best New Restaurant 2024 — Miami New Times",
  "Top 10 Caribbean Restaurants — Eater Miami",
  "Chef of the Year Nominee — James Beard Foundation",
];

export default function AboutPage() {
  return (
    <>
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="relative pt-44 lg:pt-56 pb-32 lg:pb-44 overflow-hidden">
        <Image
          src="/images/logo-wall.jpg"
          alt="Marc's Cuisine"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-midnight/75" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <FadeUp>
            <p className="text-gold text-sm tracking-widest uppercase font-body mb-4">
              Est. 2024
            </p>
            <h1 className="font-display text-5xl md:text-7xl text-ivory mb-6">
              Our Story
            </h1>
            <p className="font-body text-ivory/70 text-lg max-w-2xl mx-auto">
              A declaration of Haitian culinary excellence
            </p>
          </FadeUp>
        </div>
      </section>

      {/* ───────────────────── Story ───────────────────── */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <div className="max-w-3xl mx-auto">
              <div className="w-12 h-[1px] bg-gold mb-10 mx-auto" />
              <p className="font-body text-charcoal leading-relaxed text-lg mb-8">
                Marc&apos;s Cuisine was born from a singular conviction: that
                Haitian food belongs in the conversation of great world
                cuisines. Founded by Chef Marc Beauchamp, a Port-au-Prince
                native who trained in Paris and New York, the restaurant is
                both a homecoming and a declaration. Every dish is an act of
                cultural memory — grandmother&apos;s recipes refined with
                classical technique, familiar flavors presented with the
                elegance they have always deserved.
              </p>
              <p className="font-body text-charcoal leading-relaxed text-lg">
                We source our ingredients with obsessive care: black djon djon
                mushrooms flown in from the northern provinces, Scotch bonnet
                peppers grown by a Haitian family farm in South Florida, fresh
                conch sourced daily from the Keys. The result is food that is
                undeniably, unapologetically Haitian — and unmistakably
                Marc&apos;s.
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ───────────────────── Chef ───────────────────── */}
      <section className="bg-midnight py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="relative">
                <div className="border-2 border-gold p-1">
                  <Image
                    src="/images/dining-couple.png"
                    alt="Chef Marc Beauchamp"
                    width={640}
                    height={480}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
              <div>
                <p className="text-gold text-sm tracking-widest uppercase font-body mb-4">
                  The Visionary
                </p>
                <h2 className="font-display text-4xl md:text-5xl text-ivory mb-8 leading-tight">
                  Chef Marc Beauchamp
                </h2>
                <p className="font-body text-muted leading-relaxed mb-6">
                  Born and raised in Port-au-Prince, Chef Marc discovered his
                  calling in his grandmother&apos;s kitchen, where the
                  fundamentals of Haitian cooking — patience, respect for
                  ingredients, and fearless seasoning — were instilled before
                  he could reach the countertop.
                </p>
                <p className="font-body text-muted leading-relaxed mb-6">
                  After formal training at Le Cordon Bleu in Paris and stages
                  at Michelin-starred kitchens in New York, Marc returned to
                  South Florida with a mission: to present Haitian cuisine with
                  the same refinement and reverence afforded to French,
                  Japanese, and Italian traditions.
                </p>
                <p className="font-body text-muted leading-relaxed">
                  Marc&apos;s Cuisine is the realization of that mission — a
                  space where the bold, soulful flavors of Haiti meet the
                  precision of classical technique.
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ───────────────────── Values ───────────────────── */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-16">
              <p className="text-gold text-sm tracking-widest uppercase font-body mb-4">
                What Guides Us
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-midnight">
                Our Values
              </h2>
            </div>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {values.map((value, i) => (
              <FadeUp key={value.title} delay={i * 100}>
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-6 flex items-center justify-center border border-gold">
                    <svg
                      className="w-5 h-5 text-gold"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                    >
                      {value.title === "Quality" && (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                        />
                      )}
                      {value.title === "Heritage" && (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
                        />
                      )}
                      {value.title === "Community" && (
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
                        />
                      )}
                    </svg>
                  </div>
                  <h3 className="font-display text-2xl text-midnight mb-4">
                    {value.title}
                  </h3>
                  <p className="font-body text-charcoal text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────── Awards / Press ───────────────────── */}
      <section className="bg-midnight py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeUp>
            <div className="text-center mb-16">
              <p className="text-gold text-sm tracking-widest uppercase font-body mb-4">
                Recognition
              </p>
              <h2 className="font-display text-4xl md:text-5xl text-ivory">
                Press &amp; Awards
              </h2>
            </div>
          </FadeUp>
          <div className="max-w-3xl mx-auto divide-y divide-gold/20">
            {awards.map((award, i) => (
              <FadeUp key={award} delay={i * 100}>
                <p className="font-display text-xl md:text-2xl text-ivory/80 text-center py-8">
                  {award}
                </p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
