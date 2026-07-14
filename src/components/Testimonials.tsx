"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import siteConfig from "@/config/site.config";
import { cn } from "@/lib/utils";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="inline-flex gap-0.5 text-accent" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={cn("text-sm", i < rating ? "opacity-100" : "opacity-25")}>
          ★
        </span>
      ))}
    </span>
  );
}

export default function Testimonials() {
  const { badge, headline, subheadline, items } = siteConfig.testimonials;

  return (
    <section id="testimonials" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-widest text-primary">
            {badge}
          </span>
          <h2 className="mt-4 font-heading text-3xl font-bold text-dark sm:text-4xl lg:text-5xl">
            {headline}
          </h2>
          <p className="mt-4 font-body text-base leading-relaxed text-muted sm:text-lg">
            {subheadline}
          </p>
        </motion.div>

        {/* Testimonial Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2"
        >
          {items.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={cardVariants}
              className="relative rounded-2xl border border-background-alt bg-background p-8"
            >
              {/* Decorative Opening Quote */}
              <span
                className="pointer-events-none absolute left-6 top-4 select-none font-heading text-6xl leading-none text-accent/20"
                aria-hidden="true"
              >
                &ldquo;
              </span>

              {/* Quote Text */}
              <blockquote className="relative z-10 pt-6">
                <p className="font-body text-base italic leading-relaxed text-dark">
                  {testimonial.quote}
                </p>
              </blockquote>

              {/* Divider */}
              <div className="mt-6 border-t border-accent/20 pt-6">
                {/* Author Row */}
                <div className="flex items-center gap-4">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-heading text-sm font-semibold text-dark">
                      {testimonial.name}
                    </p>
                    <p className="font-body text-sm text-muted">
                      {testimonial.role}
                    </p>
                  </div>
                  <StarRating rating={testimonial.rating} />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Navigation Dots (mobile page indicator) */}
        <div className="mt-10 flex items-center justify-center gap-2 md:hidden">
          {items.map((testimonial, index) => (
            <span
              key={testimonial.id}
              className={cn(
                "h-2 w-2 rounded-full transition-colors",
                index === 0 ? "bg-primary" : "bg-primary/25"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
