"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { SiteData } from "@/lib/content";
import { ContentInline } from "@/components/edit/ContentField";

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

          <div className="mt-8 flex flex-wrap gap-4">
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
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <div className="placeholder-border aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl lg:aspect-square">
            <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-beige to-white p-8 text-center">
              <Image
                src="/logo.jpeg"
                alt="NextIQ Interiors Logo"
                width={200}
                height={200}
                className="mb-6 rounded-xl shadow-lg"
                priority
              />
              <p className="text-xs font-medium tracking-wider text-gold uppercase">
                [HERO BANNER IMAGE — Bright luxury living room]
              </p>
              <p className="mt-2 max-w-xs text-xs text-grey">
                Replace with AI-generated hero: sunlit modern Indian home interior
              </p>
            </div>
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
