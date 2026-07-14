"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import siteConfig from "@/config/site.config";
import { cn } from "@/lib/utils";

export default function Gallery() {
  const { badge, headline, subheadline, images } = siteConfig.gallery;
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const getAspectClass = (span?: "tall" | "wide" | "normal") => {
    switch (span) {
      case "tall":
        return "aspect-[3/4]";
      case "wide":
        return "aspect-[4/3]";
      default:
        return "aspect-square";
    }
  };

  const getImageHeight = (span?: "tall" | "wide" | "normal") => {
    return span === "tall" ? 900 : 600;
  };

  return (
    <>
      <section id="gallery" className="section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="uppercase tracking-widest text-accent text-sm font-body font-medium">
              {badge}
            </span>
            <h2 className="font-heading text-dark mt-4 mb-5">{headline}</h2>
            <p className="text-muted font-body text-base leading-relaxed">
              {subheadline}
            </p>
          </motion.div>

          {/* Masonry Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="masonry-grid"
          >
            {images.map((image, index) => (
              <div
                key={index}
                className="masonry-item"
              >
                <div
                  className={cn(
                    "group relative rounded-xl overflow-hidden cursor-pointer",
                    getAspectClass(image.span)
                  )}
                  onClick={() => setSelectedImage(index)}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={800}
                    height={getImageHeight(image.span)}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Hover Overlay */}
                  <div
                    className={cn(
                      "absolute inset-0 bg-dark/50 flex items-end p-6",
                      "opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    )}
                  >
                    <p className="text-white font-body text-sm font-medium tracking-wide">
                      {image.alt}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-dark/90 backdrop-blur-sm p-4 cursor-pointer"
            onClick={() => setSelectedImage(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-5xl w-full max-h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={images[selectedImage].src}
                alt={images[selectedImage].alt}
                width={1200}
                height={800}
                className="w-full h-full object-contain rounded-lg"
              />
              <p className="text-center text-white/80 font-body text-sm mt-4 tracking-wide">
                {images[selectedImage].alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
