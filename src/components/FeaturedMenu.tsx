"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import siteConfig from "@/config/site.config";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function FeaturedMenu() {
  const { badge, headline, subheadline, items, ctaLabel, ctaHref } =
    siteConfig.menu;

  return (
    <section id="menu" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ─── Section Header ─── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="inline-block h-px w-8 bg-accent" />
            <span className="font-body text-sm uppercase tracking-widest text-accent">
              {badge}
            </span>
            <span className="inline-block h-px w-8 bg-accent" />
          </div>
          <h2 className="font-heading text-3xl leading-tight text-dark sm:text-4xl lg:text-5xl">
            {headline}
          </h2>
          <p className="mt-4 font-body text-base leading-relaxed text-muted">
            {subheadline}
          </p>
        </motion.div>

        {/* ─── Menu Grid ─── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((item) => (
            <motion.div
              key={item.id}
              variants={cardVariant}
              className="group overflow-hidden rounded-2xl bg-background transition-shadow duration-300 hover:shadow-lg"
            >
              {/* Card Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {/* Item Badge */}
                {item.badge && (
                  <span className="absolute right-3 top-3 rounded-full bg-accent px-3 py-1 font-body text-xs font-medium text-dark">
                    {item.badge}
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6">
                <span className="font-body text-xs uppercase tracking-wider text-accent">
                  {item.category}
                </span>
                <h3 className="mt-1 font-heading text-lg text-dark">
                  {item.name}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
                <p className="mt-4 font-heading text-xl text-accent">
                  {item.price}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ─── CTA Button ─── */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={fadeUp}
          className="mt-14 flex justify-center"
        >
          <a
            href={ctaHref}
            className={cn(
              "inline-flex items-center rounded-full border-2 border-primary px-8 py-3",
              "font-body text-sm font-medium tracking-wide text-primary",
              "transition-colors duration-300",
              "hover:bg-primary hover:text-white",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            )}
          >
            {ctaLabel}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
