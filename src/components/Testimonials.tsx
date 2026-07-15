"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import siteConfig from "@/config/site.config";

export default function Testimonials() {
  const { headline, items } = siteConfig.testimonials;
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [items.length]);

  return (
    <section 
      id="testimonials"
      className="relative min-h-screen bg-[#111] flex items-center justify-center overflow-hidden py-24"
    >
      {/* Background grain */}
      <div 
        className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none" 
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}
      />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center">
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-neutral-500 uppercase tracking-[0.4em] text-xs font-medium mb-16 md:mb-24"
        >
          {headline}
        </motion.p>

        <div className="relative w-full min-h-[50vh] md:min-h-[60vh] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, filter: "blur(12px)", scale: 0.95 }}
              animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
              exit={{ opacity: 0, filter: "blur(12px)", scale: 1.05 }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center"
            >
              <h3 className="font-heading text-4xl md:text-6xl lg:text-7xl xl:text-[5.5rem] text-neutral-100 leading-[1.15] md:leading-[1.1] tracking-tight max-w-6xl mx-auto mb-16">
                &ldquo;{items[currentIndex].quote}&rdquo;
              </h3>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
                className="flex flex-col items-center gap-6"
              >
                <div className="h-px w-16 bg-neutral-600" />
                <div>
                  <p className="font-heading text-2xl md:text-3xl text-neutral-200 mb-2">
                    {items[currentIndex].name}
                  </p>
                  <p className="font-body text-xs text-neutral-500 uppercase tracking-[0.2em]">
                    {items[currentIndex].role}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress Indicators */}
        <div className="flex gap-6 mt-20">
          {items.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className="relative py-4 group"
              aria-label={`View testimonial ${idx + 1}`}
            >
              <div 
                className={`h-[2px] transition-all duration-700 ease-out ${
                  idx === currentIndex 
                    ? 'w-16 bg-neutral-200' 
                    : 'w-8 bg-neutral-800 group-hover:bg-neutral-600'
                }`} 
              />
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
