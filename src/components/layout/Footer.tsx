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
            {site.address2 && (
              <p className="mt-3 text-sm text-grey">
                <strong className="text-foreground">Alternate:</strong>
                <br />
                <ContentInline value={site.address2.line1} path="site.address2.line1" />
                <br />
                <ContentInline value={site.address2.line2} path="site.address2.line2" />
                <br />
                <ContentInline value={site.address2.city} path="site.address2.city" />
                , {" "}
                <ContentInline value={site.address2.state} path="site.address2.state" />
              </p>
            )}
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
            <div className="mt-4 flex items-center justify-center gap-4">
              {site.contact?.social?.instagram && (
                <a
                  href={site.contact.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="text-grey hover:text-gold"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <path d="M16 11.37a4 4 0 1 1-4.63-4.63" />
                    <path d="M17.5 6.5h.01" />
                  </svg>
                </a>
              )}
              {site.contact?.social?.facebook && (
                <a
                  href={site.contact.social.facebook}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="text-grey hover:text-gold"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 2h-3a4 4 0 0 0-4 4v3H8v4h3v8h4v-8h3l1-4h-4V6a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
              )}
              {site.contact?.social?.linkedin && (
                <a
                  href={site.contact.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="text-grey hover:text-gold"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h4v16H4z" />
                    <circle cx="6" cy="6" r="2" />
                    <path d="M9 8h4v2h.1a4 4 0 0 1 4-2c4 0 5 2.5 5 6v6h-4v-5.5c0-1.3 0-3-1.8-3-1.8 0-2.1 1.5-2.1 2.9V20H9V8z" />
                  </svg>
                </a>
              )}
              {site.contact?.social?.youtube && (
                <a
                  href={site.contact.social.youtube}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="text-grey hover:text-gold"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 7.2a2.8 2.8 0 0 0-1.95-1.95C18.6 5 12 5 12 5s-6.6 0-8.05.25A2.8 2.8 0 0 0 2 7.2 29.3 29.3 0 0 0 2 16.8a2.8 2.8 0 0 0 1.95 1.95C5.4 19 12 19 12 19s6.6 0 8.05-.25A2.8 2.8 0 0 0 22 16.8 29.3 29.3 0 0 0 22 7.2Z" />
                    <polygon points="10 15 15 12 10 9 10 15" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-beige-dark pt-8 text-center text-xs text-grey">
          © {new Date().getFullYear()} {site.company}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
