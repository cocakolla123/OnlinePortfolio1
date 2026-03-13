"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { projects, type Project } from "@/lib/data";
import ScrollReveal from "./ui/ScrollReveal";

function ExternalLinkIcon() {
  return (
    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  );
}

function FeaturedProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    const y = -((e.clientX - rect.left) / rect.width - 0.5) * 8;
    setTilt({ x, y });
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovered(false); }}
      onMouseEnter={() => setHovered(true)}
      style={{ perspective: 1200 }}
    >
      <motion.div
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative overflow-hidden rounded-3xl border border-white/[0.07] glass group cursor-default"
      >
        {/* Gradient background */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(ellipse at 30% 50%, ${project.accentFrom}18, transparent 60%), radial-gradient(ellipse at 70% 50%, ${project.accentTo}12, transparent 60%)`,
          }}
        />

        {/* Top gradient bar */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{
            background: `linear-gradient(90deg, ${project.accentFrom}, ${project.accentTo})`,
            opacity: hovered ? 1 : 0.4,
            transition: "opacity 0.4s",
          }}
        />

        <div className="relative p-8 md:p-10">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
            <div>
              {project.period && (
                <span className="font-mono text-xs text-text-muted mb-2 block">
                  {project.period}
                </span>
              )}
              <h3 className="font-display font-bold text-2xl md:text-3xl text-text-primary leading-tight">
                {project.title}
              </h3>
              <p
                className="font-display font-semibold mt-1"
                style={{ color: project.accentFrom }}
              >
                {project.subtitle}
              </p>
            </div>
            {project.links.length > 0 && (
              <div className="flex gap-2 flex-shrink-0">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass border border-white/10 text-xs font-semibold font-mono text-text-secondary hover:text-text-primary hover:border-white/20 transition-all duration-200"
                  >
                    {link.label}
                    <ExternalLinkIcon />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Description */}
          <p className="text-text-secondary font-body text-base leading-relaxed mb-6 max-w-2xl">
            {project.description}
          </p>

          {/* Bullets */}
          <ul className="space-y-2 mb-8">
            {project.bullets.map((b, bi) => (
              <li key={bi} className="flex items-start gap-3">
                <span
                  className="mt-2 flex-shrink-0 w-1 h-1 rounded-full"
                  style={{ backgroundColor: project.accentFrom }}
                />
                <span className="text-text-secondary font-body text-sm leading-relaxed">
                  {b}
                </span>
              </li>
            ))}
          </ul>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full font-mono text-xs border"
                style={{
                  color: project.accentFrom,
                  borderColor: project.accentFrom + "35",
                  backgroundColor: project.accentFrom + "10",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function SmallProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.4 + index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden rounded-2xl glass border border-white/[0.07] p-6 group cursor-default hover:border-white/[0.15] transition-all duration-300"
    >
      {/* Top bar */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, ${project.accentFrom}, ${project.accentTo})`,
          opacity: hovered ? 1 : 0.3,
        }}
      />

      <div className="mb-4">
        <h3 className="font-display font-bold text-lg text-text-primary leading-tight">
          {project.title}
        </h3>
        <p
          className="font-mono text-xs mt-1 font-semibold"
          style={{ color: project.accentFrom }}
        >
          {project.subtitle}
        </p>
        {project.period && (
          <span className="font-mono text-xs text-text-muted mt-1 block">
            {project.period}
          </span>
        )}
      </div>

      <p className="text-text-secondary font-body text-sm leading-relaxed mb-4">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 rounded-full font-mono text-[11px] border"
            style={{
              color: project.accentFrom,
              borderColor: project.accentFrom + "30",
              backgroundColor: project.accentFrom + "0c",
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {project.links.length > 0 && (
        <div className="flex gap-2 mt-auto">
          {project.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs font-mono text-text-muted hover:text-text-primary transition-colors"
            >
              {link.label} <ExternalLinkIcon />
            </a>
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default function ProjectsSection() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative section-padding overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyan-500/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-violet-600/6 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <span className="section-label">Selected Work</span>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-display font-bold text-[clamp(2rem,4.5vw,3rem)] leading-tight text-text-primary mt-2 mb-4">
            Things I&apos;ve shipped.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <p className="text-text-secondary font-body text-base max-w-xl mb-14">
            From production AI plugins to fine-tuned language models and community-scale hackathons.
          </p>
        </ScrollReveal>

        {/* Featured cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {featured.map((project, i) => (
            <FeaturedProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* Other projects */}
        {others.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {others.map((project, i) => (
              <SmallProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
