"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { person } from "@/lib/data";
import ScrollReveal from "./ui/ScrollReveal";

function MagneticEmailLink() {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.12;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.12;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };

  const handleMouseLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0, 0)";
  };

  return (
    <a
      ref={ref}
      href={`mailto:${person.email}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group inline-flex items-center gap-3 transition-transform duration-300"
    >
      <span className="font-display font-bold text-[clamp(1.5rem,4vw,3.5rem)] text-text-primary group-hover:text-gradient-violet transition-all duration-400 break-all">
        {person.email}
      </span>
      <motion.span
        className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center border border-violet-500/40 text-violet-400 group-hover:bg-violet-600/20 group-hover:border-violet-400 transition-all duration-300"
        whileHover={{ rotate: 45 }}
        transition={{ duration: 0.25 }}
      >
        <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7m10 0v10" />
        </svg>
      </motion.span>
    </a>
  );
}

function SocialButton({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -3, scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="flex items-center gap-2.5 px-5 py-3 rounded-2xl glass border border-white/[0.08] text-sm font-semibold font-display text-text-secondary hover:text-text-primary hover:border-white/20 transition-colors duration-300"
    >
      {icon}
      {label}
    </motion.a>
  );
}

export default function ContactSection() {
  return (
    <section id="contact" className="relative section-padding overflow-hidden">
      {/* Glow backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-600/30 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px]"
          style={{
            background: "radial-gradient(ellipse at center, rgba(124,58,237,0.08) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="max-w-4xl">
          <ScrollReveal>
            <span className="section-label">Contact</span>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h2 className="font-display font-bold text-[clamp(2.5rem,6vw,4.5rem)] leading-tight text-text-primary mt-2 mb-6">
              Let&apos;s build{" "}
              <span className="text-gradient-violet">something</span> great.
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-text-secondary font-body text-lg leading-relaxed mb-12 max-w-2xl">
              I&apos;m open to full-time software engineering roles, AI engineering opportunities, and ambitious startup projects. If you&apos;re building something interesting — reach out.
            </p>
          </ScrollReveal>

          {/* Email link */}
          <ScrollReveal delay={0.25}>
            <div className="mb-10 overflow-hidden">
              <MagneticEmailLink />
            </div>
          </ScrollReveal>

          {/* Divider */}
          <ScrollReveal delay={0.3}>
            <div className="w-16 h-px bg-gradient-to-r from-violet-600/60 to-cyan-500/60 mb-10" />
          </ScrollReveal>

          {/* Social links */}
          <ScrollReveal delay={0.35}>
            <div className="flex flex-wrap gap-3 mb-10">
              <SocialButton
                href={person.linkedin}
                label="LinkedIn"
                icon={<LinkedInIcon />}
              />
              <SocialButton
                href={person.github}
                label="GitHub"
                icon={<GitHubIcon />}
              />
              <SocialButton
                href={`mailto:${person.email}`}
                label="Email"
                icon={<EmailIcon />}
              />
            </div>
          </ScrollReveal>

          {/* Resume download */}
          <ScrollReveal delay={0.4}>
            <motion.a
              href={person.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-magnetic btn-primary inline-flex"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <DownloadIcon />
              Download Resume
            </motion.a>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
  );
}
