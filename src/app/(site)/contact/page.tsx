import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderField } from "@/components/ui/PlaceholderField";
import { getSite } from "@/lib/content-server";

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
              <div className="mt-4 space-y-3">
                <PlaceholderField label="Email" value={contact.email} />
                <PlaceholderField label="Website" value={contact.website} />
                <PlaceholderField label="Instagram" value={contact.social.instagram} />
                <PlaceholderField label="Facebook" value={contact.social.facebook} />
                <PlaceholderField label="LinkedIn" value={contact.social.linkedin} />
                <PlaceholderField label="YouTube" value={contact.social.youtube} />
                <div className="flex items-center gap-4 pt-2">
                  <PlaceholderField label="QR Code" value="[INSERT QR CODE HERE]" className="flex-1" />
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
