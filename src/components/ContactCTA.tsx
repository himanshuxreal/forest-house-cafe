"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import siteConfig from "@/config/site.config";

export default function ContactCTA() {
  return (
    <section
      id="reserve"
      className={cn(
        "noise-overlay relative overflow-hidden",
        "bg-primary py-24 md:py-32 lg:py-40"
      )}
    >
      {/* ── Decorative elements ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 -top-32 h-[500px] w-[500px] rounded-full bg-accent opacity-10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full bg-accent opacity-[0.07] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-px w-[60%] -translate-x-1/2 -translate-y-1/2 bg-accent/20"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-12 top-16 h-24 w-24 rounded-full border border-accent/20"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-20 left-16 h-16 w-16 rounded-full border border-accent/15"
      />

      {/* ── Content ── */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="font-heading text-3xl leading-tight text-white md:text-5xl lg:text-6xl"
        >
          {siteConfig.cta.headline}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="mx-auto mt-6 max-w-2xl font-body text-base text-white/70 md:text-lg"
        >
          {siteConfig.cta.subheadline}
        </motion.p>

        {/* ── Buttons ── */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
          <motion.a
            href={siteConfig.cta.primaryCta.href}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            className={cn(
              "inline-flex items-center gap-2.5 rounded-full bg-accent px-8 py-4",
              "font-body text-sm font-semibold text-dark",
              "shadow-lg shadow-accent/20 transition-transform hover:scale-105",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            )}
          >
            <Phone className="h-5 w-5" />
            {siteConfig.cta.primaryCta.label}
          </motion.a>

          <motion.a
            href={siteConfig.cta.secondaryCta.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.45, ease: "easeOut" }}
            className={cn(
              "inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-8 py-4",
              "font-body text-sm font-semibold text-white backdrop-blur-sm",
              "transition-colors hover:bg-white/20",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            )}
          >
            <MessageCircle className="h-5 w-5" />
            {siteConfig.cta.secondaryCta.label}
          </motion.a>
        </div>
      </div>
    </section>
  );
}
