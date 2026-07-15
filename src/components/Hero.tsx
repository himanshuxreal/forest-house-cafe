"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import siteConfig from "@/config/site.config";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

function LuxuryButton({ children }: { children: React.ReactNode }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group relative flex items-center justify-center overflow-hidden rounded-full bg-white/10 px-8 py-4 text-xs sm:text-sm tracking-[0.2em] uppercase text-white backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition-all hover:bg-white/20 hover:border-white/40"
    >
      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[150%] transition-transform duration-1000 ease-in-out group-hover:translate-x-[150%]" />
      <span className="relative z-10 flex items-center gap-3">
        {children}
        <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.5} />
      </span>
    </motion.button>
  );
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const { hero } = siteConfig;

  // Cinematic Parallax mapping
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative h-[100svh] w-full overflow-hidden bg-dark"
    >
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: backgroundY }}
      >
        <Image
          src={hero.image}
          alt={siteConfig.name}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
          quality={100}
        />
        {/* Adjusted cinematic gradient mask overlays for visibility and readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80" />
      </motion.div>

      {/* Film grain overlay */}
      <div className="grain-overlay absolute inset-0 z-10 opacity-30 mix-blend-overlay pointer-events-none" />

      {/* Content Container */}
      <motion.div
        className="relative z-20 flex h-full w-full flex-col items-center justify-center px-6 pt-24"
        style={{ y: textY, opacity: textOpacity }}
      >
        <div className="flex w-full max-w-7xl flex-col items-center text-center">
          
          {/* Main Headline */}
          <div className="overflow-hidden py-2 md:py-4">
            <motion.h1
              className="font-heading text-white tracking-tighter drop-shadow-2xl"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 1.4,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.2,
              }}
            >
              {hero.headline}
            </motion.h1>
          </div>

          {/* Subheadline with Blur Reveal */}
          <motion.p
            className="mt-6 max-w-md text-base font-light leading-relaxed text-white/90 sm:max-w-lg md:mt-10 md:text-xl lg:max-w-2xl font-body drop-shadow-md"
            initial={{ opacity: 0, filter: "blur(12px)", y: 20 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{
              duration: 1.5,
              ease: [0.16, 1, 0.3, 1],
              delay: 0.8,
            }}
          >
            {hero.subheadline}
          </motion.p>

          {/* Luxury Explore Button */}
          <motion.div
            className="mt-12 md:mt-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.2,
              ease: [0.16, 1, 0.3, 1],
              delay: 1.2,
            }}
          >
            <LuxuryButton>
              Explore
            </LuxuryButton>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
