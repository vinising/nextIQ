import { SectionHeading } from "@/components/ui/SectionHeading";
import { MediaPlaceholder } from "@/components/ui/PlaceholderField";

export function Execution() {
  const highlights = [
    "Dedicated site supervisors on every project",
    "Daily progress tracking and client updates",
    "Multi-stage quality inspections",
    "Snag-free handover with documentation",
    "Skilled craftsmen across all trades",
    "Timeline adherence with milestone accountability",
  ];

  return (
    <section id="execution" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Turnkey Excellence"
              title="Execution Excellence"
              description="Design is only half the story. Our on-site teams bring your vision to life with precision, professionalism, and pride."
              align="left"
            />

            <ul className="mt-8 space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-grey">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-green" />
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-8 rounded-xl bg-beige p-4 text-sm text-foreground">
              <strong>Our promise:</strong> What we design is exactly what you
              receive — no compromises, no shortcuts, no surprises.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <MediaPlaceholder label="[Site execution — team at work]" aspect="square" />
            <MediaPlaceholder label="[Material selection scene]" aspect="square" />
            <MediaPlaceholder
              label="[Quality inspection on site]"
              aspect="square"
              className="sm:col-span-2"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
