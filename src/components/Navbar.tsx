"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TreePine, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import siteConfig from "@/config/site.config";

import { Camera as Instagram, MapPin, Phone } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-[var(--ease-cinematic)]",
        scrolled
          ? "py-2 bg-dark/70 backdrop-blur-2xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)]"
          : "py-6 bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10 relative">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          className="group flex items-center gap-3 relative z-10"
        >
          <TreePine
            className="h-7 w-7 text-white transition-transform duration-500 group-hover:scale-110"
            strokeWidth={1.5}
          />
          <span className="font-heading text-2xl font-medium tracking-tight text-white">
            {siteConfig.name}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-10 lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          {siteConfig.nav.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="group relative py-2 text-[13px] font-medium tracking-[0.1em] text-white/80 transition-colors duration-300 font-body uppercase hover:text-white"
              >
                {link.label}
                <span className="absolute -bottom-1 left-1/2 h-[1px] w-0 -translate-x-1/2 bg-white transition-all duration-500 ease-[var(--ease-cinematic)] group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-6 relative z-10">
          <a href="#" className="text-white/80 hover:text-white transition-colors">
            <Instagram className="w-4 h-4" strokeWidth={1.5} />
          </a>
          <a href={`tel:${siteConfig.location.phone.replace(/\s/g, "")}`} className="text-white/80 hover:text-white transition-colors">
            <Phone className="w-4 h-4" strokeWidth={1.5} />
          </a>
          
          <a
            href={siteConfig.nav.cta.href}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(siteConfig.nav.cta.href);
            }}
            className="group relative flex items-center justify-center overflow-hidden rounded-full bg-white/10 px-6 py-2.5 text-[11px] uppercase tracking-[0.15em] font-medium text-white backdrop-blur-xl border border-white/20 transition-all hover:bg-white/20 hover:border-white/40 shadow-lg"
          >
            <span className="relative z-10 flex items-center gap-2">
              {siteConfig.nav.cta.label}
            </span>
            <div className="absolute inset-0 -translate-x-[150%] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-in-out group-hover:translate-x-[150%]" />
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className={cn(
            "relative z-50 flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 lg:hidden",
            scrolled ? "text-dark" : "text-white"
          )}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          <AnimatePresence mode="wait" initial={false}>
            {mobileOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="h-6 w-6" />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu className="h-6 w-6" />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </nav>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMobileOpen(false)}
            />

            {/* Panel */}
            <motion.div
              className="fixed right-0 top-0 z-40 flex h-full w-[85%] max-w-sm flex-col bg-background shadow-2xl lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
              }}
            >
              {/* Panel header spacer */}
              <div className="h-20" />

              {/* Links */}
              <nav className="flex flex-1 flex-col gap-1 px-6 pt-4">
                {siteConfig.nav.links.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="group flex items-center rounded-xl px-4 py-3.5 text-lg font-medium text-dark transition-colors duration-200 hover:bg-primary/5 hover:text-primary font-body"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i + 0.1, duration: 0.3 }}
                  >
                    <span className="mr-3 h-1.5 w-1.5 rounded-full bg-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                    {link.label}
                  </motion.a>
                ))}

                {/* Mobile CTA */}
                <motion.a
                  href={siteConfig.nav.cta.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(siteConfig.nav.cta.href);
                  }}
                  className="mt-6 flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-white transition-all duration-300 hover:bg-primary-light font-body"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.3 }}
                >
                  {siteConfig.nav.cta.label}
                </motion.a>
              </nav>

              {/* Bottom decorative element */}
              <div className="px-6 pb-8">
                <div className="flex items-center gap-3 rounded-xl bg-primary/5 px-4 py-3">
                  <TreePine className="h-5 w-5 text-primary" strokeWidth={1.5} />
                  <span className="text-sm text-muted font-body">
                    {siteConfig.tagline}
                  </span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
