"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import siteConfig from "@/config/site.config";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 },
  }),
};

export default function About() {
  const { badge, headline, paragraphs, stats, image } = siteConfig.about;

  return (
    <section id="about" className="section-padding bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          {/* ─── Left Column: Image with frame effect ─── */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeUp}
            custom={0}
            className="relative"
          >
            {/* Accent-colored offset frame behind the image */}
            <div
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl bg-accent/20"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-2xl">
              <Image
                src={image}
                alt={headline}
                width={960}
                height={720}
                className="h-auto w-full object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </motion.div>

          {/* ─── Right Column: Content ─── */}
          <div>
            {/* Badge */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              custom={0}
              className="mb-4 flex items-center gap-3"
            >
              <span className="inline-block h-px w-8 bg-accent" />
              <span className="font-body text-sm uppercase tracking-widest text-accent">
                {badge}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              custom={1}
              className="font-heading text-3xl leading-tight text-dark sm:text-4xl lg:text-5xl"
            >
              {headline}
            </motion.h2>

            {/* Paragraphs */}
            <div className="mt-6 space-y-4">
              {paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-80px" }}
                  variants={fadeUp}
                  custom={index + 2}
                  className="font-body text-base leading-relaxed text-muted"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Stats Grid */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              custom={paragraphs.length + 2}
              className="mt-10 grid grid-cols-2 gap-6 border-t border-accent/20 pt-8 sm:grid-cols-4"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-80px" }}
                  variants={fadeUp}
                  custom={paragraphs.length + 3 + index}
                  className="text-center sm:text-left"
                >
                  <p className="font-heading text-2xl text-primary lg:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 font-body text-sm text-muted">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
