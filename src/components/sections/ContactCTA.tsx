import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContentInline } from "@/components/edit/ContentField";
import { getSite } from "@/lib/content-server";

export async function ContactCTA() {
  const site = await getSite();

  return (
    <section id="contact-cta" className="section-padding bg-gradient-to-br from-sky/20 via-beige to-white">
      <div className="mx-auto max-w-4xl text-center">
        <SectionHeading
          eyebrow="Get Started"
          title="Let's Create Your Dream Space"
          description="Book a free consultation with our design team. We'll visit your site, understand your vision, and share a tailored proposal."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="rounded-full bg-gold px-10 py-4 text-sm font-semibold text-white shadow-lg hover:bg-gold-dark"
          >
            Book Free Consultation
          </Link>
          <a
            href={`tel:${site.directors[0].phone}`}
            className="rounded-full border-2 border-gold/40 bg-white px-10 py-4 text-sm font-semibold hover:border-gold"
          >
            Call {site.directors[0].phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

export async function ThankYouCTA() {
  const site = await getSite();

  return (
    <section className="section-padding bg-gradient-to-br from-gold/15 via-beige to-sky/20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold tracking-[0.3em] text-gold uppercase">Thank You</p>
        <ContentInline
          as="h2"
          value={site.closingStatement}
          path="site.closingStatement"
          className="mt-4 font-serif text-3xl font-semibold text-foreground md:text-4xl"
        />
        <p className="mt-4 text-grey">
          We look forward to partnering with you on your next interior journey.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-block rounded-full bg-gold px-10 py-4 text-sm font-semibold text-white hover:bg-gold-dark"
        >
          Start Your Project Today
        </Link>
      </div>
    </section>
  );
}
