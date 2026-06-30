"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { SiteData } from "@/lib/content";
import { ContentInline } from "@/components/edit/ContentField";
import { QRPlaceholder } from "@/components/ui/QRPlaceholder";

export function Hero({ site }: { site: SiteData }) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-beige to-sky/20">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 right-0 h-96 w-96 rounded-full bg-sky/40 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
      </div>

      <div className="section-padding relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-gold uppercase">
            Bengaluru&apos;s Premium Interior Partner
          </p>
          <h1 className="font-serif text-4xl font-semibold leading-tight md:text-5xl lg:text-6xl">
            Next<span className="text-gold-gradient">IQ</span> Interiors
          </h1>
          <p className="mt-2 text-sm tracking-widest text-grey uppercase">
            Pvt. Ltd.
          </p>
          <ContentInline
            as="p"
            value={site.tagline}
            path="site.tagline"
            className="mt-6 font-serif text-2xl text-foreground/90 md:text-3xl"
          />
          <p className="mt-4 max-w-lg text-base leading-relaxed text-grey md:text-lg">
            End-to-end interior design and turnkey execution for homes,
            offices, and commercial spaces — crafted with creativity, delivered
            with integrity.
          </p>
          <ContentInline
            as="p"
            value={site.brandLine}
            path="site.brandLine"
            className="mt-4 text-xs tracking-[0.2em] text-gold uppercase"
          />

          <div className="mt-8 flex flex-col gap-6 lg:gap-8">
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-gold-dark hover:shadow-xl"
              >
                Schedule Your Consultation
              </Link>
              <Link
                href="#portfolio"
                className="rounded-full border-2 border-gold/40 bg-white px-8 py-3.5 text-sm font-semibold text-foreground transition-all hover:border-gold hover:bg-beige"
              >
                View Our Portfolio
              </Link>
            </div>

            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
              <div className="flex flex-wrap gap-3">
                {site.contact.social.instagram && (
                  <a
                    href={site.contact.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-beige-dark bg-white/90 px-4 py-3 text-sm font-semibold text-foreground transition hover:border-gold hover:text-gold"
                  >
                    <span>Instagram</span>
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <path d="M16 11.37a4 4 0 1 1-4.63-4.63" />
                      <path d="M17.5 6.5h.01" />
                    </svg>
                  </a>
                )}
                {site.contact.social.facebook && (
                  <a
                    href={site.contact.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-beige-dark bg-white/90 px-4 py-3 text-sm font-semibold text-foreground transition hover:border-gold hover:text-gold"
                  >
                    <span>Facebook</span>
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 2h-3a4 4 0 0 0-4 4v3H8v4h3v8h4v-8h3l1-4h-4V6a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </a>
                )}
                {site.contact.social.linkedin && (
                  <a
                    href={site.contact.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-beige-dark bg-white/90 px-4 py-3 text-sm font-semibold text-foreground transition hover:border-gold hover:text-gold"
                  >
                    <span>LinkedIn</span>
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h4v16H4z" />
                      <circle cx="6" cy="6" r="2" />
                      <path d="M9 8h4v2h.1a4 4 0 0 1 4-2c4 0 5 2.5 5 6v6h-4v-5.5c0-1.3 0-3-1.8-3-1.8 0-2.1 1.5-2.1 2.9V20H9V8z" />
                    </svg>
                  </a>
                )}
                {site.contact.social.youtube && (
                  <a
                    href={site.contact.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-beige-dark bg-white/90 px-4 py-3 text-sm font-semibold text-foreground transition hover:border-gold hover:text-gold"
                  >
                    <span>YouTube</span>
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 7.2a2.8 2.8 0 0 0-1.95-1.95C18.6 5 12 5 12 5s-6.6 0-8.05.25A2.8 2.8 0 0 0 2 7.2 29.3 29.3 0 0 0 2 16.8a2.8 2.8 0 0 0 1.95 1.95C5.4 19 12 19 12 19s6.6 0 8.05-.25A2.8 2.8 0 0 0 22 16.8 29.3 29.3 0 0 0 22 7.2Z" />
                      <polygon points="10 15 15 12 10 9 10 15" />
                    </svg>
                  </a>
                )}
              </div>
              {site.contact.social.youtube ? (
                <div className="rounded-4xl border border-beige-dark bg-white/90 p-4 shadow-sm">
                  <p className="text-[10px] font-semibold tracking-[0.3em] text-grey uppercase">
                    Scan to view our YouTube channel
                  </p>
                  <div className="mt-3">
                    <QRPlaceholder value={site.contact.social.youtube} size={96} label="YouTube" />
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl lg:aspect-square">
            <Image
              src="/images/hero1.png"
              alt="Sunlit modern Indian home interior"
              width={900}
              height={1125}
              className="h-full w-full object-cover"
              priority
            />
          </div>
          <div className="absolute -bottom-4 -left-4 rounded-xl bg-white px-4 py-3 shadow-lg">
            <p className="text-xs text-grey">Trusted in</p>
            <p className="font-serif text-lg font-semibold text-green">
              Bengaluru
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
