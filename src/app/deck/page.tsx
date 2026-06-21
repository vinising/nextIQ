import Image from "next/image";
import Link from "next/link";
import { getDeckSlides } from "@/lib/deck-slides";
import { getSite } from "@/lib/content-server";
import { DeckPrintButton } from "@/components/deck/DeckPrintButton";
import "./deck.css";

export const metadata = {
  title: "NextIQ Interiors — Pitch Deck",
  description: "20-slide company profile for NextIQ Interiors Pvt. Ltd.",
};

export default async function DeckPage() {
  const site = await getSite();
  const deckSlides = await getDeckSlides();

  return (
    <div className="deck-root min-h-full bg-beige">
      <div className="no-print fixed top-4 right-4 z-50 flex gap-2">
        <DeckPrintButton />
        <Link
          href="/"
          className="rounded-full border border-gold bg-white px-5 py-2 text-sm font-semibold text-gold"
        >
          ← Website
        </Link>
      </div>

      {deckSlides.map((slide) => (
        <section key={slide.number} className="deck-slide">
          <div className="deck-slide-inner">
            <div className="deck-header">
              <Image
                src="/logo.jpeg"
                alt="NextIQ"
                width={56}
                height={56}
                className="deck-logo rounded-full"
              />
              <span className="deck-slide-num">
                {String(slide.number).padStart(2, "0")} / 20
              </span>
            </div>

            {slide.subtitle && slide.number !== 20 && (
              <p className="deck-eyebrow">{slide.subtitle}</p>
            )}
            {slide.number === 20 && (
              <p className="deck-eyebrow">Thank You</p>
            )}

            <h1 className="deck-title">{slide.title}</h1>

            {slide.body && (
              <p className="deck-body whitespace-pre-line">{slide.body}</p>
            )}

            {slide.bullets && (
              <ul className="deck-bullets">
                {slide.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}

            {slide.cta && <p className="deck-cta">{slide.cta}</p>}

            <footer className="deck-footer">
              <span>{site.company}</span>
              <span className="text-gold">{site.brandLine}</span>
            </footer>
          </div>
        </section>
      ))}

      <p className="no-print py-8 text-center text-sm text-grey">
        Full copy and speaker notes: <code>prd/deck-content/</code> · Export
        guide: <code>prd/deck-export.md</code>
      </p>
    </div>
  );
}
