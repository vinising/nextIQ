import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContentInline } from "@/components/edit/ContentField";
import { getServices } from "@/lib/content-server";

export async function Services() {
  const { categories } = await getServices();

  return (
    <section id="services" className="section-padding bg-gradient-to-b from-beige to-white">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="What We Do"
          title="Our Services"
          description="Comprehensive interior solutions — from concept to keys-in-hand."
        />

        <div className="mt-16 space-y-12">
          {categories.map((cat, catIndex) => (
            <div key={cat.id}>
              <h3 className="mb-6 font-serif text-2xl font-semibold text-foreground">{cat.title}</h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {cat.services.map((service, serviceIndex) => (
                  <div
                    key={service}
                    className="flex items-center gap-3 rounded-xl border border-beige-dark bg-white px-4 py-3.5 shadow-sm transition-all hover:border-gold/50 hover:shadow-md"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full bg-gold" />
                    <ContentInline
                      value={service}
                      path={`services.categories[${catIndex}].services[${serviceIndex}]`}
                      className="text-sm font-medium text-foreground"
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-gold/10 p-8 text-center">
          <p className="font-serif text-xl font-semibold text-foreground">Not sure where to start?</p>
          <p className="mt-2 text-grey">
            Tell us about your space and we&apos;ll recommend the perfect solution.
          </p>
          <a
            href="/contact"
            className="mt-4 inline-block rounded-full bg-gold px-8 py-3 text-sm font-semibold text-white hover:bg-gold-dark"
          >
            Get Expert Advice
          </a>
        </div>
      </div>
    </section>
  );
}
