"use client";

import { motion } from "framer-motion";
import { Leaf, ArrowUp, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import siteConfig from "@/config/site.config";
import type { ReactNode } from "react";

/* ── Social SVG Icons ── */
const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

/* ── Platform → Icon mapping ── */
const socialIconMap: Record<string, () => ReactNode> = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  Twitter: TwitterIcon,
};

export default function Footer() {
  const handleBackToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-primary text-white border-t border-white/10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto max-w-7xl px-6 py-16 md:py-20"
      >
        {/* ── Top Grid ── */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* Column 1 — Brand */}
          <div>
            <div className="flex items-center gap-2">
              <Leaf className="h-5 w-5 text-accent" />
              <span className="font-heading text-2xl text-white">
                {siteConfig.name}
              </span>
            </div>

            <p className="mt-4 max-w-xs font-body text-sm leading-relaxed text-white/60">
              {siteConfig.footer.description}
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              {siteConfig.footer.socialLinks.map((link) => {
                const Icon = socialIconMap[link.platform];
                return (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-full bg-white/10",
                      "transition-colors hover:bg-accent hover:text-dark",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    )}
                  >
                    {Icon ? <Icon /> : <Globe className="h-4 w-4" />}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3 className="font-heading text-lg text-white mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {siteConfig.footer.quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={cn(
                      "font-body text-sm text-white/60 transition-colors hover:text-accent",
                      "focus-visible:outline-none focus-visible:text-accent"
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Hours & Contact */}
          <div>
            <h3 className="font-heading text-lg text-white mb-6">
              Opening Hours
            </h3>
            <ul className="space-y-3">
              {siteConfig.location.openingHours.map((slot) => (
                <li
                  key={slot.days}
                  className="flex items-start justify-between gap-4 font-body text-sm text-white/60"
                >
                  <span>{slot.days}</span>
                  <span className="whitespace-nowrap">{slot.hours}</span>
                </li>
              ))}
            </ul>

            <a
              href={`mailto:${siteConfig.location.email}`}
              className="mt-4 inline-block font-body text-sm text-accent transition-colors hover:text-accent/80"
            >
              {siteConfig.location.email}
            </a>
          </div>
        </div>

        {/* ── Divider ── */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="font-body text-sm text-white/40">
              {siteConfig.footer.copyright}
            </p>

            <a
              href="#home"
              onClick={handleBackToTop}
              className={cn(
                "inline-flex items-center gap-1.5 font-body text-sm text-white/40 transition-colors hover:text-accent",
                "focus-visible:outline-none focus-visible:text-accent"
              )}
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
