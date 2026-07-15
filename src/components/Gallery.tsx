"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import siteConfig from "@/config/site.config";
import { cn } from "@/lib/utils";

export default function Gallery() {
  const { headline, images } = siteConfig.gallery;
  const targetRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section 
      id="gallery" 
      ref={targetRef} 
      className="relative h-[400vh] bg-[#F7F5F0]"
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        
        {/* Floating Headline */}
        <motion.div 
          className="absolute top-1/4 left-6 md:left-24 z-20 pointer-events-none"
          style={{ 
            opacity: useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [1, 1, 0, 0])
          }}
        >
          <h2 className="text-6xl md:text-[8rem] font-heading text-neutral-900 tracking-tighter leading-none mix-blend-exclusion text-white">
            {headline}
          </h2>
        </motion.div>

        {/* Horizontal Track */}
        <motion.div 
          style={{ x }} 
          className="flex gap-12 md:gap-24 px-6 md:px-24 ml-[10vw] md:ml-[30vw] items-center"
        >
          {images.map((image, index) => {
            const isPortrait = image.aspect === "portrait";
            const isSquare = image.aspect === "square";
            
            return (
              <div
                key={index}
                className={cn(
                  "relative flex-shrink-0 overflow-hidden group",
                  isPortrait ? "w-[75vw] md:w-[30vw] aspect-[3/4]" :
                  isSquare ? "w-[85vw] md:w-[40vw] aspect-square" :
                  "w-[90vw] md:w-[50vw] aspect-[4/3]",
                  // Stagger vertical alignment for an editorial look
                  index % 2 === 0 ? "md:mt-32" : "md:-mt-32"
                )}
              >
                <div className="absolute inset-0 bg-neutral-900/10 z-10 transition-opacity duration-700 group-hover:opacity-0" />
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />
                
                {/* Image Caption */}
                <div className="absolute bottom-6 left-6 z-20 overflow-hidden">
                  <motion.p 
                    initial={{ y: "100%" }}
                    whileInView={{ y: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="text-white font-body text-sm tracking-widest uppercase bg-black/30 backdrop-blur-md px-4 py-2"
                  >
                    {image.alt}
                  </motion.p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
