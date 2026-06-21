import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContentInline } from "@/components/edit/ContentField";
import { getStats } from "@/lib/content-server";

export async function Stats() {
  const { stats } = await getStats();

  return (
    <section id="stats" className="section-padding bg-gradient-to-br from-sky/30 via-beige to-white">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="By The Numbers"
          title="Project Statistics"
          description="Our track record speaks for itself — update these figures with your latest achievements."
        />

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-beige-dark bg-white p-8 text-center shadow-sm"
            >
              <div className="font-serif text-4xl font-semibold text-gold md:text-5xl">
                <ContentInline
                  value={stat.value}
                  path={`stats.stats[${index}].value`}
                />
                <span className="text-2xl">{stat.suffix}</span>
              </div>
              <p className="mt-2 text-sm text-grey">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
