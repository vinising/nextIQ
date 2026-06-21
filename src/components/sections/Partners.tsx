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
              key={cat}
              className="flex items-center justify-center rounded-xl border border-beige-dark bg-white p-6 text-center shadow-sm"
            >
              <div>
                <p className="font-medium text-foreground">{cat}</p>
                <p className="mt-2 text-xs italic text-gold">
                  [INSERT PARTNER LOGOS HERE]
                </p>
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
