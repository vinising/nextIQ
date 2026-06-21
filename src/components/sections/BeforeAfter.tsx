import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContentField } from "@/components/edit/ContentField";
import { ContentMedia } from "@/components/edit/ContentMedia";
import { getPortfolio } from "@/lib/content-server";

export async function BeforeAfter() {
  const { beforeAfter } = await getPortfolio();

  return (
    <section id="before-after" className="section-padding bg-beige">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Transformations"
          title="Before & After"
          description="See the dramatic difference expert design and execution can make."
        />

        <div className="mt-16 space-y-12">
          {beforeAfter.map((item, index) => {
            const base = `portfolio.beforeAfter[${index}]`;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-beige-dark bg-white shadow-sm"
              >
                <div className="grid md:grid-cols-2">
                  <div className="relative">
                    <span className="absolute top-4 left-4 z-10 rounded-full bg-foreground/80 px-3 py-1 text-xs font-semibold text-white">
                      {item.beforeLabel}
                    </span>
                    <ContentMedia
                      value={item.beforeImage}
                      label={item.beforeImage}
                      path={`${base}.beforeImage`}
                      aspect="wide"
                      className="rounded-none border-0 md:aspect-auto md:h-full md:min-h-[280px]"
                    />
                  </div>
                  <div className="relative">
                    <span className="absolute top-4 left-4 z-10 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-white">
                      {item.afterLabel}
                    </span>
                    <ContentMedia
                      value={item.afterImage}
                      label={item.afterImage}
                      path={`${base}.afterImage`}
                      aspect="wide"
                      className="rounded-none border-0 md:aspect-auto md:h-full md:min-h-[280px]"
                    />
                  </div>
                </div>
                <div className="space-y-2 p-6">
                  <ContentField label="Project" value={item.name} path={`${base}.name`} />
                  <ContentField label="Location" value={item.location} path={`${base}.location`} />
                  <ContentField
                    label="Description"
                    value={item.description}
                    path={`${base}.description`}
                    multiline
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
