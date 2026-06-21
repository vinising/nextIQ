import Link from "next/link";
import Image from "next/image";
import { navLinks } from "@/lib/content";
import { MobileNav } from "./MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-beige-dark/60 bg-white/95 backdrop-blur-md">
      <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.jpeg"
            alt="NextIQ Interiors"
            width={48}
            height={48}
            className="h-10 w-10 rounded-full object-cover md:h-12 md:w-12"
          />
          <div className="hidden sm:block">
            <p className="font-serif text-lg font-semibold leading-tight">
              Next<span className="text-gold-gradient">IQ</span>
            </p>
            <p className="text-[10px] tracking-[0.2em] text-grey uppercase">
              Interiors
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/deck"
            className="text-sm font-medium text-foreground/80 transition-colors hover:text-gold"
          >
            Deck
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-gold-dark hover:shadow-md sm:inline-block"
          >
            Book Consultation
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
