import { SectionHeading } from "@/components/ui/SectionHeading";

export function VisionMission() {
  return (
    <section id="vision" className="section-padding bg-beige">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our Purpose"
          title="Vision & Mission"
          description="Guiding every project with clarity, creativity, and commitment to excellence."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-beige-dark bg-white p-8 shadow-sm md:p-10">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-sky/30">
              <span className="font-serif text-xl text-sky-dark">V</span>
            </div>
            <h3 className="font-serif text-2xl font-semibold">Our Vision</h3>
            <p className="mt-4 leading-relaxed text-grey">
              To redefine how India experiences interior spaces — creating
              environments that are beautiful, functional, and delivered with
              unwavering integrity. We envision a future where every home and
              workplace reflects the aspirations of those who inhabit it.
            </p>
          </div>

          <div className="rounded-2xl border border-beige-dark bg-white p-8 shadow-sm md:p-10">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-green/20">
              <span className="font-serif text-xl text-green">M</span>
            </div>
            <h3 className="font-serif text-2xl font-semibold">Our Mission</h3>
            <p className="mt-4 leading-relaxed text-grey">
              To deliver end-to-end interior design and turnkey execution that
              exceeds client expectations — through creative excellence,
              transparent communication, timely delivery, and a relentless focus
              on quality at every stage of the project lifecycle.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
