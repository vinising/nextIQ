import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContentField } from "@/components/edit/ContentField";
import { ContentMedia } from "@/components/edit/ContentMedia";
import { getSite } from "@/lib/content-server";

export async function Team() {
  const site = await getSite();

  return (
    <section id="team" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Leadership"
          title="Meet Our Directors"
          description="The vision and execution behind every NextIQ project."
        />

        <div className="mt-16 grid gap-10 md:grid-cols-2">
          {site.directors.map((director, index) => (
            <div
              key={director.name}
              className="overflow-hidden rounded-2xl border border-beige-dark bg-gradient-to-br from-white to-beige/40 shadow-sm"
            >
              <ContentMedia
                value={director.photo ?? `[PROFESSIONAL HEADSHOT — ${director.name}]`}
                label={`[PROFESSIONAL HEADSHOT — ${director.name}]`}
                path={`site.directors[${index}].photo`}
                aspect="wide"
                className="rounded-none border-0 border-b border-beige-dark"
              />
              <div className="p-8">
                <h3 className="font-serif text-2xl font-semibold">{director.name}</h3>
                <p className="text-sm font-medium text-gold">{director.role}</p>
                <ContentField
                  label="Phone display"
                  value={director.phoneDisplay}
                  path={`site.directors[${index}].phoneDisplay`}
                  className="mt-2"
                />
                <ContentField
                  label="Bio"
                  value={director.bio}
                  path={`site.directors[${index}].bio`}
                  className="mt-4"
                  displayClassName="leading-relaxed text-grey"
                  multiline
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
