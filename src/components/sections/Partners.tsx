import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { partnerCategories } from "@/lib/content";

export function Partners() {
  return (
    <section id="partners" className="section-padding bg-gradient-to-b from-white to-beige">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Quality Assured"
          title="Materials & Brand Partners"
          description="We source premium materials from trusted brands to ensure durability, aesthetics, and long-term value."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {partnerCategories.map((cat) => (
            <div
              key={cat.label}
              className="rounded-xl border border-beige-dark bg-white p-6 shadow-sm"
            >
              <div className="space-y-4 text-center">
                <p className="font-medium text-foreground">{cat.label}</p>
                {cat.logos?.length ? (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                    {cat.logos.map((logo) => (
                      <div
                        key={logo}
                        className="mx-auto flex h-12 md:h-16 items-center justify-center rounded-2xl bg-beige/70 px-3 py-2"
                      >
                        <Image
                          src={logo}
                          alt={`${cat.label} partner logo`}
                          width={160}
                          height={56}
                          className="h-full w-full object-contain"
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-xs italic text-gold">
                    [INSERT PARTNER LOGOS HERE]
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-grey">
          Every material is selected for quality, warranty, and design harmony
          with your space.
        </p>
      </div>
    </section>
  );
}
