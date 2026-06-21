import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContentField, ContentInline } from "@/components/edit/ContentField";
import { ContentMedia } from "@/components/edit/ContentMedia";
import { ContentQR } from "@/components/edit/ContentQR";
import { getPortfolio } from "@/lib/content-server";
import type { PortfolioProject } from "@/lib/content";

function ProjectCard({
  project,
  sectionIndex,
  projectIndex,
}: {
  project: PortfolioProject;
  sectionIndex: number;
  projectIndex: number;
}) {
  const base = `portfolio.sections[${sectionIndex}].projects[${projectIndex}]`;

  return (
    <div className="overflow-hidden rounded-2xl border border-beige-dark bg-white shadow-sm transition-all hover:shadow-lg">
      <ContentMedia
        value={project.photoFolder}
        label={`[${project.category} — ${project.name}]`}
        path={`${base}.photoFolder`}
        aspect="wide"
        className="rounded-none border-0 border-b border-beige-dark"
      />
      <div className="space-y-3 p-5">
        <ContentField label="Project" value={project.name} path={`${base}.name`} />
        <div className="grid grid-cols-2 gap-3">
          <ContentField label="Client" value={project.client} path={`${base}.client`} />
          <ContentField label="Location" value={project.location} path={`${base}.location`} />
          <ContentField label="Size" value={project.size} path={`${base}.size`} />
          <ContentField label="Cost" value={project.cost} path={`${base}.cost`} />
          <ContentField label="Completed" value={project.completed} path={`${base}.completed`} />
        </div>
        <div className="flex items-start gap-4">
          <ContentQR value={project.qrCode} path={`${base}.qrCode`} />
          <div className="min-w-0 flex-1">
            <ContentField label="Google Drive" value={project.driveLink} path={`${base}.driveLink`} />
          </div>
        </div>
      </div>
    </div>
  );
}

export async function Portfolio({
  showHeading = true,
  showFullPortfolioLink = true,
}: {
  showHeading?: boolean;
  showFullPortfolioLink?: boolean;
}) {
  const { sections, photoCategories } = await getPortfolio();

  return (
    <section id="portfolio" className="section-padding bg-beige">
      <div className="mx-auto max-w-7xl">
        {showHeading && (
          <SectionHeading
            eyebrow="Our Work"
            title="Portfolio"
            description="A showcase of spaces we've transformed — your project could be next."
          />
        )}

        {showHeading && (
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {photoCategories.map((cat, index) => (
              <span
                key={cat}
                className="rounded-full border border-gold/30 bg-white px-3 py-1 text-xs text-grey"
              >
                <ContentInline
                  value={cat}
                  path={`portfolio.photoCategories[${index}]`}
                  className="text-xs text-grey"
                />
              </span>
            ))}
          </div>
        )}

        <div className="mt-16 space-y-20">
          {sections.map((section, sectionIndex) => (
            <div key={section.id} id={section.id}>
              <h3 className="font-serif text-2xl font-semibold md:text-3xl">{section.title}</h3>
              <p className="mt-2 text-grey">{section.description}</p>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {section.projects.map((project, projectIndex) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    sectionIndex={sectionIndex}
                    projectIndex={projectIndex}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {showFullPortfolioLink && (
          <div className="mt-12 text-center">
            <a
              href="/portfolio"
              className="inline-block rounded-full border-2 border-gold px-8 py-3 text-sm font-semibold text-gold transition-all hover:bg-gold hover:text-white"
            >
              View Full Portfolio
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
