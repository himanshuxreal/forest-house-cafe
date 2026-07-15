"use client";

import { motion } from "framer-motion";
import siteConfig from "@/config/site.config";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ArrowRight, CalendarDays, Mail } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 w-full h-full">
        <Image
          src={siteConfig.hero.videoPlaceholderImage}
          alt="Atmosphere"
          fill
          className="object-cover scale-105"
          quality={90}
        />
        {/* Extreme Contrast Overlays */}
        <div className="absolute inset-0 bg-dark/60 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-dark/80" />
        <div className="grain-overlay opacity-40" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center container-premium px-6">
        <motion.div
          initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="max-w-4xl"
        >
          <span className="font-body text-xs sm:text-sm uppercase tracking-[0.4em] text-white/70 mb-8 block drop-shadow-md font-medium">
            Begin Your Journey
          </span>
          <h2 className="font-heading text-white mb-12 drop-shadow-2xl">
            A Table In The Forest Awaits
          </h2>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-16">
            {/* Primary Action Button */}
            <a 
              href="#location" 
              className="group relative flex items-center justify-center overflow-hidden rounded-full bg-white px-10 py-5 text-[13px] uppercase tracking-[0.15em] font-semibold text-dark shadow-[0_8px_32px_rgba(255,255,255,0.15)] transition-all hover:bg-neutral-200 hover:scale-105"
            >
              <span className="relative z-10 flex items-center gap-3">
                <CalendarDays className="w-4 h-4" />
                Reserve a Table
                <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" />
              </span>
            </a>

            {/* Secondary Action Button */}
            <a 
              href={`mailto:${siteConfig.location.email}`}
              className="group relative flex items-center justify-center overflow-hidden rounded-full bg-white/5 px-10 py-5 border border-white/20 text-white font-body text-[13px] uppercase tracking-[0.15em] font-medium backdrop-blur-xl transition-all hover:bg-white/10 hover:border-white/40 shadow-lg hover:scale-105"
            >
              <span className="relative z-10 flex items-center gap-3">
                <Mail className="w-4 h-4" />
                Contact Us
              </span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
