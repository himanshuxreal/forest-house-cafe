"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import siteConfig from "@/config/site.config";
import { cn } from "@/lib/utils";

export default function WhyChooseUs() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  
  return (
    <section ref={containerRef} className="relative w-full py-32 lg:py-48 bg-background overflow-hidden">
      <div className="container-premium mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Typography */}
          <div className="order-2 lg:order-1 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <span className="font-body text-xs uppercase tracking-[0.3em] text-accent mb-6 block font-medium">
                {siteConfig.experience.subheadline}
              </span>
              <h2 className="font-heading text-dark text-5xl md:text-6xl lg:text-7xl mb-10 leading-[1.1] tracking-tight">
                {siteConfig.experience.headline}
              </h2>
              <p className="font-body text-[17px] md:text-[19px] leading-[1.8] text-dark/70 font-light">
                {siteConfig.experience.text}
              </p>
              
              <div className="mt-12 h-px w-24 bg-dark/20" />
            </motion.div>
          </div>

          {/* Image framed perfectly */}
          <div className="order-1 lg:order-2 w-full h-[500px] lg:h-[700px] relative overflow-hidden rounded-sm shadow-2xl">
            <motion.div style={{ y: imageY }} className="absolute inset-0 w-full h-[110%] -top-[5%]">
              <Image
                src={siteConfig.experience.image}
                alt={siteConfig.experience.headline}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={90}
              />
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
