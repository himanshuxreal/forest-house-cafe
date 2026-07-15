"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import siteConfig from "@/config/site.config";

export default function About() {
  const { headline, paragraphs, images } = siteConfig.about;
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const mainImageY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const secondaryImageY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section ref={containerRef} id="about" className="relative py-24 lg:py-32 bg-background text-dark overflow-hidden">
      <div className="mx-auto w-full px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Typography */}
          <div className="lg:col-span-5 relative z-10 flex flex-col justify-center pt-10">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading text-dark mb-10"
            >
              {headline}
            </motion.h2>

            <div className="space-y-8">
              {paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.2 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="font-body text-[17px] md:text-[19px] leading-[1.8] text-dark/80"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
            
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              whileInView={{ opacity: 1, width: "80px" }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 1 }}
              className="mt-16 hidden lg:block h-[1px] bg-dark/30"
            />
          </div>

          {/* Right Column: Magazine Style Images */}
          <div className="lg:col-span-7 relative flex items-center justify-center h-auto min-h-[600px] lg:min-h-[750px] w-full mt-12 lg:mt-0">
            
            {/* Main Image */}
            <motion.div 
              style={{ y: mainImageY }}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-0 top-0 w-[75%] h-[80%] z-0 overflow-hidden shadow-2xl"
            >
              <Image
                src={images.main}
                alt="Forest House Interior"
                fill
                className="object-cover hover:scale-105 transition-transform duration-[2s] ease-out"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </motion.div>

            {/* Secondary Image */}
            <motion.div 
              style={{ y: secondaryImageY }}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-0 bottom-10 w-[55%] h-[55%] z-20 overflow-hidden shadow-xl border-4 border-background"
            >
              <Image
                src={images.secondary}
                alt="Forest House Details"
                fill
                className="object-cover hover:scale-105 transition-transform duration-[2s] ease-out"
                sizes="(max-width: 1024px) 100vw, 30vw"
              />
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
