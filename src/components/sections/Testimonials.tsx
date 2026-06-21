import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContentField } from "@/components/edit/ContentField";
import { getTestimonials } from "@/lib/content-server";

export async function Testimonials() {
  const { items } = await getTestimonials();

  return (
    <section id="testimonials" className="section-padding bg-gradient-to-b from-beige to-white">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Client Love"
          title="What Our Clients Say"
          description="Real feedback from homeowners and businesses who trusted us with their spaces."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {items.map((item, index) => (
            <div
              key={item.id}
              className="relative rounded-2xl border border-beige-dark bg-white p-8 shadow-sm"
            >
              <span className="font-serif text-5xl leading-none text-gold/30">
                &ldquo;
              </span>
              <ContentField
                label="Quote"
                value={item.quote}
                path={`testimonials.items[${index}].quote`}
                className="mt-2"
                displayClassName="italic leading-relaxed text-grey"
                multiline
              />
              <div className="mt-6 border-t border-beige-dark pt-4 space-y-2">
                <ContentField
                  label="Client"
                  value={item.client}
                  path={`testimonials.items[${index}].client`}
                  displayClassName="font-semibold text-foreground"
                />
                <ContentField
                  label="Project"
                  value={item.project}
                  path={`testimonials.items[${index}].project`}
                  displayClassName="text-xs text-grey"
                />
                <ContentField
                  label="Location"
                  value={item.location}
                  path={`testimonials.items[${index}].location`}
                  displayClassName="text-xs text-gold"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
