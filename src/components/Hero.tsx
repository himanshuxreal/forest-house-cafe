"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import siteConfig from "@/config/site.config";

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const slideInRightVariants = {
  hidden: { opacity: 0, x: 80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
      delay: 1.0,
    },
  },
};

const scrollIndicatorVariants = {
  initial: { y: 0, opacity: 1 },
  animate: {
    y: [0, 10, 0],
    opacity: [1, 0.4, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export default function Hero() {
  const { hero } = siteConfig;

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={hero.image}
          alt={siteConfig.name}
          fill={true}
          priority={true}
          className="object-cover"
          sizes="100vw"
        />
      </div>

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/20" />

      {/* Subtle noise texture */}
      <div className="noise-overlay absolute inset-0 pointer-events-none" />

      {/* Main Content */}
      <motion.div
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-5 pt-20 text-center lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Decorative Accent Line */}
        <motion.div
          className="mb-8 h-[3px] w-12 rounded-full bg-accent"
          variants={fadeUpVariants}
        />

        {/* Headline */}
        <motion.h1
          className="font-heading font-extrabold leading-[1.1] tracking-tight text-white"
          variants={fadeUpVariants}
        >
          {hero.headline.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/80 font-body md:text-lg lg:mt-8 lg:text-xl"
          variants={fadeUpVariants}
        >
          {hero.subheadline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-5 lg:mt-12"
          variants={fadeUpVariants}
        >
          {/* Primary CTA */}
          <a
            href={hero.primaryCta.href}
            className={cn(
              "inline-flex items-center justify-center rounded-full bg-accent px-8 py-4 text-base font-semibold text-dark transition-all duration-300 font-body",
              "hover:scale-105 hover:shadow-xl hover:shadow-accent/30 active:scale-[0.98]"
            )}
          >
            {hero.primaryCta.label}
          </a>

          {/* Secondary CTA */}
          <a
            href={hero.secondaryCta.href}
            className={cn(
              "inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-4 text-base font-semibold text-white transition-all duration-300 font-body",
              "hover:bg-white/10 hover:border-white/50 active:scale-[0.98]"
            )}
          >
            {hero.secondaryCta.label}
          </a>
        </motion.div>
      </motion.div>

      {/* Floating Badge Card */}
      <motion.div
        className="absolute bottom-24 right-5 z-10 hidden md:block lg:bottom-28 lg:right-12 xl:right-20"
        variants={slideInRightVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="animate-float glass-dark rounded-2xl px-6 py-5">
          {/* Stars & Rating */}
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-accent text-accent"
                  strokeWidth={0}
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-white font-body">
              {hero.badges.rating}
            </span>
          </div>

          <p className="mt-1 text-xs text-white/60 font-body">
            {hero.badges.ratingText}
          </p>

          {/* Features */}
          <div className="mt-3 flex flex-col gap-1.5">
            {hero.badges.features.map((feature, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-accent" />
                <span className="text-xs text-white/80 font-body">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        variants={scrollIndicatorVariants}
        initial="initial"
        animate="animate"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-white/50 transition-colors duration-300 hover:text-white/80"
          aria-label="Scroll down"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.25em] font-body">
            Scroll
          </span>
          <ChevronDown className="h-5 w-5" strokeWidth={1.5} />
        </a>
      </motion.div>
    </section>
  );
}
