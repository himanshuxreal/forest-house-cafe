"use client";

import { motion } from "framer-motion";
import { Leaf, ChefHat, TreePine, Heart, type LucideIcon } from "lucide-react";
import siteConfig from "@/config/site.config";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Leaf,
  ChefHat,
  TreePine,
  Heart,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function WhyChooseUs() {
  const { badge, headline, subheadline, items } = siteConfig.whyChooseUs;

  return (
    <section className="section-padding bg-primary text-white relative overflow-hidden">
      {/* Subtle decorative gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(200,155,90,0.08),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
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
          <h2 className="font-heading text-white mt-4 mb-5">{headline}</h2>
          <p className="text-white/70 font-body text-base leading-relaxed">
            {subheadline}
          </p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {items.map((item, index) => {
            const Icon = iconMap[item.icon];

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className={cn(
                  "bg-white/5 backdrop-blur border border-white/10 rounded-2xl p-8",
                  "hover:-translate-y-1 transition-transform duration-300",
                  "hover:border-accent/30"
                )}
              >
                {/* Icon */}
                <div className="rounded-full bg-accent/20 w-14 h-14 flex items-center justify-center">
                  {Icon && <Icon className="w-6 h-6 text-accent" />}
                </div>

                {/* Title */}
                <h3 className="text-white font-heading text-xl mt-6">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-white/70 font-body text-sm mt-3 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
