"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import siteConfig from "@/config/site.config";

import { MapPin, Phone as PhoneIcon, Mail, MessageCircle, Clock } from "lucide-react";

export default function Location() {
  const { address, phone, whatsapp, email, image, openingHours } = siteConfig.location;

  return (
    <section id="location" className="relative min-h-screen bg-background flex flex-col lg:flex-row">
      {/* Left side: Moody Image */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="w-full lg:w-1/2 h-[60vh] lg:h-screen relative"
      >
        {/* Dark overlays for extra moodiness */}
        <div className="absolute inset-0 bg-neutral-900/30 mix-blend-multiply z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent z-10" />
        
        <Image
          src={image}
          alt="Forest House Location"
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        
        {/* Mobile-only overlay text */}
        <div className="absolute bottom-10 left-10 z-20 block lg:hidden">
           <MapPin className="text-white w-6 h-6 mb-4" />
           <h2 className="font-heading text-4xl text-white">Sanctuary</h2>
        </div>
      </motion.div>

      {/* Right side: Ultra-minimalist typography */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-10 sm:p-16 lg:p-24 xl:p-32 bg-background relative z-20">
        <div className="max-w-md w-full space-y-16 sm:space-y-24">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block"
          >
            <div className="flex items-center gap-4 mb-6 text-accent">
              <MapPin className="w-5 h-5" strokeWidth={1.5} />
              <span className="font-body text-xs uppercase tracking-[0.2em] font-medium">Find Us</span>
            </div>
            <h2 className="font-heading text-5xl xl:text-6xl text-dark mb-8 tracking-tighter">
              Sanctuary
            </h2>
            <div className="h-px w-12 bg-dark/20 mb-8" />
            <p className="font-body text-dark/70 text-sm leading-loose uppercase tracking-[0.2em] max-w-[280px]">
              {address}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-12"
          >
            <div className="group flex gap-6 items-start">
              <Mail className="w-5 h-5 mt-1 text-dark/40 group-hover:text-accent transition-colors" strokeWidth={1.5} />
              <div>
                <p className="text-[10px] text-dark/50 uppercase tracking-[0.2em] mb-3 font-semibold">
                  Inquiries
                </p>
                <a 
                  href={`mailto:${email}`} 
                  className="font-heading text-2xl sm:text-3xl text-dark transition-colors group-hover:text-accent"
                >
                  {email}
                </a>
              </div>
            </div>

            <div className="group flex gap-6 items-start">
              <PhoneIcon className="w-5 h-5 mt-1 text-dark/40 group-hover:text-accent transition-colors" strokeWidth={1.5} />
              <div>
                <p className="text-[10px] text-dark/50 uppercase tracking-[0.2em] mb-3 font-semibold">
                  Reservations
                </p>
                <a 
                  href={`tel:${phone.replace(/\s/g, "")}`} 
                  className="font-heading text-2xl sm:text-3xl text-dark transition-colors group-hover:text-accent"
                >
                  {phone}
                </a>
              </div>
            </div>

            <div className="group flex gap-6 items-start">
              <MessageCircle className="w-5 h-5 mt-1 text-dark/40 group-hover:text-accent transition-colors" strokeWidth={1.5} />
              <div>
                <p className="text-[10px] text-dark/50 uppercase tracking-[0.2em] mb-3 font-semibold">
                  Direct
                </p>
                <a 
                  href={`https://wa.me/${whatsapp}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="font-heading text-2xl sm:text-3xl text-dark transition-colors group-hover:text-accent"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="group flex gap-6 items-start pt-6 border-t border-dark/10">
              <Clock className="w-5 h-5 mt-1 text-dark/40 group-hover:text-accent transition-colors" strokeWidth={1.5} />
              <div className="space-y-4">
                <p className="text-[10px] text-dark/50 uppercase tracking-[0.2em] font-semibold">
                  Hours
                </p>
                {openingHours.map((time, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6">
                     <span className="font-heading text-xl text-dark w-24">{time.days}</span>
                     <span className="font-body text-sm text-dark/60 tracking-widest">{time.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
