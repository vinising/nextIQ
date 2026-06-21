import Link from "next/link";
import { ContentInline } from "@/components/edit/ContentField";
import { getSite } from "@/lib/content-server";

export async function Footer() {
  const site = await getSite();

  return (
    <footer className="border-t border-beige-dark bg-beige">
      <div className="section-padding mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-serif text-2xl font-semibold">
              Next<span className="text-gold-gradient">IQ</span> Interiors
            </p>
            <ContentInline
              as="p"
              value={site.tagline}
              path="site.tagline"
              className="mt-2 text-sm text-grey"
            />
            <ContentInline
              as="p"
              value={site.brandLine}
              path="site.brandLine"
              className="mt-4 text-xs tracking-widest text-gold uppercase"
            />
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-foreground">Contact</p>
            <p className="mt-3 text-sm text-grey">
              <ContentInline value={site.address.line1} path="site.address.line1" />
              <br />
              <ContentInline value={site.address.line2} path="site.address.line2" />
              <br />
              <ContentInline value={site.address.city} path="site.address.city" />
              ,{" "}
              <ContentInline value={site.address.state} path="site.address.state" />
            </p>
            <div className="mt-4 space-y-1 text-sm">
              {site.directors.map((d, index) => (
                <p key={d.name}>
                  <span className="font-medium">{d.name}:</span>{" "}
                  <a href={`tel:${d.phone}`} className="text-gold hover:underline">
                    <ContentInline
                      value={d.phoneDisplay}
                      path={`site.directors[${index}].phoneDisplay`}
                    />
                  </a>
                </p>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-foreground">Quick Links</p>
            <div className="mt-3 flex flex-col gap-2 text-sm text-grey">
              <Link href="#services" className="hover:text-gold">
                Services
              </Link>
              <Link href="#portfolio" className="hover:text-gold">
                Portfolio
              </Link>
              <Link href="/contact" className="hover:text-gold">
                Contact Us
              </Link>
            </div>
            <ContentInline
              as="p"
              value={site.closingStatement}
              path="site.closingStatement"
              className="mt-6 font-serif text-lg italic text-foreground"
            />
          </div>
        </div>

        <div className="mt-12 border-t border-beige-dark pt-8 text-center text-xs text-grey">
          © {new Date().getFullYear()} {site.company}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
