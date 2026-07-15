"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import siteConfig from "@/config/site.config";
import { cn } from "@/lib/utils";

export default function FeaturedMenu() {
  const { headline, items } = siteConfig.menu;
  return (
    <section id="menu" className="py-32 lg:py-48 bg-background relative overflow-hidden">
      <div className="mx-auto w-full px-6 lg:px-20">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 md:mb-32 flex flex-col lg:flex-row lg:items-end justify-between gap-10"
        >
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <span className="inline-block h-px w-12 bg-dark/20" />
              <p className="font-body text-dark/60 uppercase tracking-[0.2em] text-xs font-medium">
                Sustainably Sourced
              </p>
            </div>
            <h2 className="font-heading text-dark text-4xl lg:text-6xl">
              {headline}
            </h2>
          </div>
          
          <div className="lg:max-w-md">
            <p className="font-body text-dark/70 text-base lg:text-lg leading-relaxed">
              Every dish is a reflection of the forest. We forage locally and source sustainably to bring the untamed flavors of the wilderness directly to your table, crafted with intention and slowness.
            </p>
          </div>
        </motion.div>

        {/* Premium Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group relative h-[500px] lg:h-[600px] w-full overflow-hidden rounded-sm cursor-pointer"
            >
              {/* Image Background */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              {/* Overlays */}
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-90" />
              <div className="absolute inset-0 z-10 bg-black/20 transition-opacity duration-700 group-hover:bg-transparent" />

              {/* Content */}
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 lg:p-10 transition-transform duration-700 ease-[var(--ease-cinematic)] translate-y-6 group-hover:translate-y-0">
                <div className="flex items-center justify-between mb-4 opacity-0 transition-opacity duration-700 delay-100 group-hover:opacity-100">
                  <span className="font-body text-[10px] uppercase tracking-[0.2em] text-white/70">
                    {item.category}
                  </span>
                  <span className="font-heading text-xl text-white/90">
                    {item.price}
                  </span>
                </div>
                
                <h3 className="font-heading text-3xl md:text-4xl text-white mb-4">
                  {item.name}
                </h3>
                
                <p className="font-body text-sm leading-relaxed text-white/70 opacity-0 transition-opacity duration-700 delay-150 group-hover:opacity-100 h-0 group-hover:h-auto overflow-hidden">
                  {item.description}
                </p>

                {/* Animated Line */}
                <div className="h-[1px] w-0 bg-white/40 mt-6 transition-all duration-700 ease-out group-hover:w-full" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
