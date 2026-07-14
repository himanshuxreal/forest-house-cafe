"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import siteConfig from "@/config/site.config";
import { cn } from "@/lib/utils";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function Location() {
  const {
    badge,
    headline,
    address,
    mapEmbedUrl,
    phone,
    whatsapp,
    googleMapsUrl,
    openingHours,
  } = siteConfig.location;

  return (
    <section id="location" className="section-padding bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 font-body text-xs font-semibold uppercase tracking-widest text-primary">
            {badge}
          </span>
          <h2 className="mt-4 font-heading text-3xl font-bold text-dark sm:text-4xl lg:text-5xl">
            {headline}
          </h2>
        </motion.div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Left Column — Map */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <div className="overflow-hidden rounded-2xl border border-background-alt">
              <iframe
                src={mapEmbedUrl}
                title="Location Map"
                className="aspect-[4/3] w-full border-0"
                allow="fullscreen"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Right Column — Contact Cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="space-y-4"
          >
            {/* Card — Call Now */}
            <motion.a
              href={`tel:${phone.replace(/\s/g, "")}`}
              variants={fadeUp}
              className="group flex items-start gap-4 rounded-xl border border-background-alt bg-white p-6 transition-shadow hover:shadow-lg"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Phone className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="font-heading text-sm font-semibold text-dark">
                  Call Now
                </p>
                <p className="mt-1 font-body text-sm text-muted">
                  {phone}
                </p>
              </div>
            </motion.a>

            {/* Card — WhatsApp */}
            <motion.a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeUp}
              className="group flex items-start gap-4 rounded-xl border border-background-alt bg-white p-6 transition-shadow hover:shadow-lg"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="font-heading text-sm font-semibold text-dark">
                  Chat on WhatsApp
                </p>
                <p className="mt-1 font-body text-sm text-muted">
                  Tap to start a conversation
                </p>
              </div>
            </motion.a>

            {/* Card — Get Directions */}
            <motion.a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeUp}
              className="group flex items-start gap-4 rounded-xl border border-background-alt bg-white p-6 transition-shadow hover:shadow-lg"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <MapPin className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="font-heading text-sm font-semibold text-dark">
                  Get Directions
                </p>
                <p className="mt-1 font-body text-sm text-muted">
                  {address}
                </p>
              </div>
            </motion.a>

            {/* Card — Opening Hours */}
            <motion.div
              variants={fadeUp}
              className="flex items-start gap-4 rounded-xl border border-background-alt bg-white p-6 transition-shadow hover:shadow-lg"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Clock className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="font-heading text-sm font-semibold text-dark">
                  Opening Hours
                </p>
                <ul className="mt-2 space-y-1">
                  {openingHours.map((entry) => (
                    <li
                      key={entry.days}
                      className="flex items-baseline justify-between gap-4 font-body text-sm text-muted"
                    >
                      <span>{entry.days}</span>
                      <span className="shrink-0 text-dark">{entry.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
