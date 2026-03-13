"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { person } from "@/lib/data";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 320);
  };

  return (
    <>
      {/* Minimal menu toggle — fixed top-right */}
      <motion.button
        className="fixed top-6 right-6 z-[60] flex flex-col items-center justify-center gap-[5px]"
        style={{
          width: 44,
          height: 44,
          borderRadius: "50%",
          background: scrolled
            ? "rgba(5,5,16,0.72)"
            : "rgba(255,255,255,0.18)",
          border: scrolled
            ? "1px solid rgba(255,255,255,0.10)"
            : "1px solid rgba(255,255,255,0.34)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          transition: "background 0.4s ease, border-color 0.4s ease",
        }}
        onClick={() => setMenuOpen((v) => !v)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
      >
        <motion.span
          className="block h-px"
          style={{
            width: 18,
            background: scrolled
              ? "rgba(241,245,249,0.9)"
              : "rgba(255,255,255,0.96)",
          }}
          animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.26, ease: "easeInOut" }}
        />
        <motion.span
          className="block h-px"
          style={{
            width: 18,
            background: scrolled
              ? "rgba(241,245,249,0.9)"
              : "rgba(255,255,255,0.96)",
          }}
          animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.18 }}
        />
        <motion.span
          className="block h-px"
          style={{
            width: 18,
            background: scrolled
              ? "rgba(241,245,249,0.9)"
              : "rgba(255,255,255,0.96)",
          }}
          animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.26, ease: "easeInOut" }}
        />
      </motion.button>

      {/* Full-screen overlay menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center"
            style={{
              background: "rgba(3,7,18,0.93)",
              backdropFilter: "blur(28px)",
              WebkitBackdropFilter: "blur(28px)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: "easeInOut" }}
          >
            {/* Backdrop click to close */}
            <div
              className="absolute inset-0"
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />

            {/* Navigation links */}
            <nav
              className="relative z-10 flex flex-col items-center gap-7"
              aria-label="Site navigation"
            >
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="font-display font-light text-white uppercase hover:opacity-50 transition-opacity duration-300"
                  style={{
                    fontSize: "clamp(1.75rem, 5vw, 3.25rem)",
                    letterSpacing: "0.22em",
                  }}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 14 }}
                  transition={{
                    delay: 0.04 + i * 0.07,
                    duration: 0.38,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                >
                  {link.label}
                </motion.button>
              ))}

              {/* Resume */}
              <motion.a
                href={person.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 px-9 py-3 rounded-full border border-white/25 font-display font-light text-white/70 text-sm uppercase tracking-[0.22em] hover:bg-white/6 hover:border-white/55 transition-all duration-300"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ delay: 0.42, duration: 0.38 }}
                onClick={() => setMenuOpen(false)}
              >
                Resume ↗
              </motion.a>
            </nav>

            {/* Subtle decorative line at bottom */}
            <motion.div
              className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <div className="w-8 h-px bg-white/15" />
              <span className="font-mono text-[10px] text-white/30 uppercase tracking-[0.25em]">
                SK
              </span>
              <div className="w-8 h-px bg-white/15" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
