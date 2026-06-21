"use client";

export function DeckPrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-full bg-gold px-5 py-2 text-sm font-semibold text-white shadow-lg hover:bg-gold-dark"
    >
      Print / Save PDF
    </button>
  );
}
