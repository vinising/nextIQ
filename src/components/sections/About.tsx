import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContentInline } from "@/components/edit/ContentField";
import { ContentMedia } from "@/components/edit/ContentMedia";
import { getSite } from "@/lib/content-server";

export async function About() {
  const site = await getSite();

  return (
    <section id="about" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <ContentMedia
            value={site.aboutImage}
            label="[ABOUT — Design team collaboration scene]"
            path="site.aboutImage"
            aspect="wide"
          />

          <div>
            <SectionHeading
              eyebrow="About Us"
              title="Where Design Intelligence Meets Flawless Execution"
              align="left"
            />
            <div className="mt-8 space-y-4 text-base leading-relaxed text-grey">
              <p>
                <strong className="text-foreground">{site.company}</strong> is a
                Bengaluru-based interior design and turnkey execution firm
                founded on a simple belief: every space has the potential to
                become an experience worth living in.
              </p>
              <p>
                From luxury villas and modern apartments to corporate offices
                and retail environments, we bring together creative design,
                meticulous planning, and professional on-site execution — all
                under one accountable team.
              </p>
              <p>
                We don&apos;t just draw beautiful plans. We build them — on time,
                on budget, and with the transparency you deserve.
              </p>
            </div>
            <ContentInline
              as="p"
              value={site.brandLine}
              path="site.brandLine"
              className="mt-6 text-sm font-semibold tracking-[0.2em] text-gold uppercase"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
