import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderField } from "@/components/ui/PlaceholderField";
import { QRPlaceholder } from "@/components/ui/QRPlaceholder";
import { getSite } from "@/lib/content-server";

type ContactLinkProps = {
  label: string;
  value: string;
  href: string;
  icon: JSX.Element;
};

function ContactLink({ label, value, href, icon }: ContactLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between rounded-3xl border border-beige-dark bg-beige/60 px-5 py-4 transition hover:border-gold hover:bg-gold/10"
    >
      <div>
        <p className="text-[10px] font-semibold tracking-wider text-grey uppercase">
          {label}
        </p>
        <p className="mt-2 text-sm text-foreground group-hover:text-gold">
          {value}
        </p>
      </div>
      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-beige-dark bg-white text-gold transition group-hover:border-gold/70">
        {icon}
      </div>
    </a>
  );
}

export default async function ContactPage() {
  const site = await getSite();
  const { contact, address, directors } = site;
  const mapEmbedUrl = contact.googleMaps.startsWith("https://www.google.com/maps/search/?api=1&query=")
    ? contact.googleMaps.replace(
        "https://www.google.com/maps/search/?api=1&query=",
        "https://www.google.com/maps?q="
      ) + "&output=embed"
    : null;

  return (
    <div className="bg-gradient-to-b from-beige to-white">
      <div className="section-padding mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Contact Us"
          title="Let's Design Something Extraordinary Together"
          description="Reach out for a free consultation. We typically respond within 24 hours."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div className="space-y-8">
            <div className="rounded-2xl border border-beige-dark bg-white p-8 shadow-sm">
              <h3 className="font-serif text-xl font-semibold">Office Address</h3>
              <p className="mt-3 text-grey">
                {address.line1}
                <br />
                {address.line2}
                <br />
                {address.city}, {address.state}, {address.country}
              </p>
              {mapEmbedUrl ? (
                <>
                  <div className="mt-6 overflow-hidden rounded-3xl border border-beige-dark shadow-sm">
                    <iframe
                      src={mapEmbedUrl}
                      title="Office location"
                      className="h-72 w-full border-0"
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                  <a
                    href={contact.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center rounded-full border border-beige-dark bg-beige px-5 py-3 text-sm font-semibold text-foreground transition hover:border-gold hover:text-gold"
                  >
                    View on Google Maps
                  </a>
                </>
              ) : (
                <PlaceholderField
                  label="Google Maps"
                  value={contact.googleMaps}
                  className="mt-4"
                />
              )}
            </div>

            <div className="rounded-2xl border border-beige-dark bg-white p-8 shadow-sm">
              <h3 className="font-serif text-xl font-semibold">Directors</h3>
              <div className="mt-4 space-y-6">
                {directors.map((d) => (
                  <div key={d.name}>
                    <p className="font-semibold">{d.name}</p>
                    <p className="text-sm text-gold">{d.role}</p>
                    <div className="mt-2 flex flex-wrap gap-3">
                      <a
                        href={`tel:${d.phone}`}
                        className="rounded-full border border-beige-dark px-4 py-1.5 text-sm text-grey hover:border-gold hover:text-gold"
                      >
                        Call {d.phoneDisplay}
                      </a>
                      <a
                        href={`https://wa.me/${d.phone.replace("+", "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-green/15 px-4 py-1.5 text-sm font-medium text-green hover:bg-green/25"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-beige-dark bg-white p-8 shadow-sm">
              <h3 className="font-serif text-xl font-semibold">Connect</h3>
              <div className="mt-4 space-y-4">
                <ContactLink
                  label="Email"
                  value={contact.email}
                  href={`mailto:${contact.email}`}
                  icon={
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 5h16v14H4z" />
                      <path d="M22 7l-10 6L2 7" />
                    </svg>
                  }
                />
                <ContactLink
                  label="Website"
                  value="Website"
                  href={contact.website}
                  icon={
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 12h16" />
                      <path d="M12 4v16" />
                      <path d="M6 6l12 12" />
                    </svg>
                  }
                />
                <ContactLink
                  label="Instagram"
                  value="Instagram"
                  href={contact.social.instagram}
                  icon={
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="4" y="4" width="16" height="16" rx="5" />
                      <path d="M16 11.37a4 4 0 1 1-4.63-4.63" />
                      <path d="M17.5 6.5h.01" />
                    </svg>
                  }
                />
                <ContactLink
                  label="Facebook"
                  value="Facebook"
                  href={contact.social.facebook}
                  icon={
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 2h-3a4 4 0 0 0-4 4v3H8v4h3v8h4v-8h3l1-4h-4V6a1 1 0 0 1 1-1h3z" />
                    </svg>
                  }
                />
                <ContactLink
                  label="LinkedIn"
                  value="LinkedIn"
                  href={contact.social.linkedin}
                  icon={
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h4v16H4z" />
                      <circle cx="6" cy="6" r="2" />
                      <path d="M9 8h4v2h.1a4 4 0 0 1 4-2c4 0 5 2.5 5 6v6h-4v-5.5c0-1.3 0-3-1.8-3-1.8 0-2.1 1.5-2.1 2.9V20H9V8z" />
                    </svg>
                  }
                />
                <ContactLink
                  label="YouTube"
                  value="YouTube"
                  href={contact.social.youtube}
                  icon={
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 7.2a2.8 2.8 0 0 0-1.95-1.95C18.6 5 12 5 12 5s-6.6 0-8.05.25A2.8 2.8 0 0 0 2 7.2 29.3 29.3 0 0 0 2 16.8a2.8 2.8 0 0 0 1.95 1.95C5.4 19 12 19 12 19s6.6 0 8.05-.25A2.8 2.8 0 0 0 22 16.8 29.3 29.3 0 0 0 22 7.2Z" />
                      <polygon points="10 15 15 12 10 9 10 15" />
                    </svg>
                  }
                />
                <div className="flex items-center gap-4 pt-2">
                  <QRPlaceholder
                    value={contact.social.youtube || contact.website || contact.googleMaps}
                    label="NextIQ QR"
                    size={112}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-beige-dark bg-white p-8 shadow-sm">
            <h3 className="font-serif text-xl font-semibold">Send an Inquiry</h3>
            <form
              className="mt-6 space-y-4"
              action="https://formspree.io/f/xzdlpwzz"
              method="POST"
            >
              <input type="hidden" name="_subject" value="New inquiry from NextIQ website" />
              <input type="hidden" name="_captcha" value="false" />
              <div>
                <label className="text-xs font-semibold tracking-wider text-grey uppercase">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  className="mt-1 w-full rounded-lg border border-beige-dark px-4 py-3 text-sm outline-none focus:border-gold"
                />
              </div>
              <div>
                <label className="text-xs font-semibold tracking-wider text-grey uppercase">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+91 XXXXX XXXXX"
                  className="mt-1 w-full rounded-lg border border-beige-dark px-4 py-3 text-sm outline-none focus:border-gold"
                />
              </div>
              <div>
                <label className="text-xs font-semibold tracking-wider text-grey uppercase">
                  Project Type
                </label>
                <select
                  name="projectType"
                  className="mt-1 w-full rounded-lg border border-beige-dark px-4 py-3 text-sm outline-none focus:border-gold"
                >
                  <option>Residential — Apartment</option>
                  <option>Residential — Villa</option>
                  <option>Modular Kitchen</option>
                  <option>Commercial — Office</option>
                  <option>Commercial — Retail</option>
                  <option>Renovation</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold tracking-wider text-grey uppercase">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell us about your project..."
                  className="mt-1 w-full rounded-lg border border-beige-dark px-4 py-3 text-sm outline-none focus:border-gold"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-gold py-3.5 text-sm font-semibold text-white hover:bg-gold-dark"
              >
                Submit Inquiry
              </button>
              <p className="text-center text-xs text-grey">
                Or call us directly for immediate assistance.
              </p>
            </form>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link href="/" className="text-sm text-gold hover:underline">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
