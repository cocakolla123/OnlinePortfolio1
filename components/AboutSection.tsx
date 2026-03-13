"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { person } from "@/lib/data";
import ScrollReveal from "./ui/ScrollReveal";

function CountUp({ target, suffix = "" }: { target: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  const numericTarget = parseInt(target.replace(/\D/g, ""), 10) || 0;
  const hasPlus = target.includes("+");

  useEffect(() => {
    if (!inView) return;
    const duration = 1500;
    const steps = 40;
    const increment = numericTarget / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= numericTarget) {
        setCount(numericTarget);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, numericTarget]);

  return (
    <span ref={ref}>
      {count}
      {hasPlus ? "+" : ""}
      {suffix}
    </span>
  );
}

export default function AboutSection() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const photoRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = photoRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 16;
    const y = -((e.clientX - rect.left) / rect.width - 0.5) * 16;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <section id="about" className="relative section-padding overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-cyan-500/6 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <span className="section-label">About Me</span>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mt-6">
          {/* Left: Content */}
          <div>
            <ScrollReveal delay={0.1}>
              <h2 className="font-display font-bold text-[clamp(2.2rem,5vw,3.5rem)] leading-tight text-text-primary mb-6">
                Builder at the intersection of{" "}
                <span className="text-gradient-violet">engineering</span> and{" "}
                <span className="text-gradient-cyan">AI</span>.
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-text-secondary font-body text-base md:text-lg leading-relaxed mb-6">
                {person.about}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <p className="text-text-secondary font-body text-base leading-relaxed mb-8">
                Currently seeking full-time software engineering and AI roles where I can bring production-grade engineering, ML systems knowledge, and a relentless builder mentality to ambitious teams.
              </p>
            </ScrollReveal>

            {/* Stats row */}
            <ScrollReveal delay={0.4}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {person.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="glass rounded-2xl p-4 text-center border border-white/[0.06] hover:border-violet-600/30 transition-colors duration-300"
                  >
                    <div className="font-display font-bold text-2xl text-gradient-violet mb-1">
                      <CountUp target={stat.value} />
                    </div>
                    <div className="font-mono text-xs text-text-muted tracking-wide uppercase leading-tight">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.5}>
              <div className="flex flex-wrap gap-3 mt-8">
                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-white/[0.08] text-sm font-semibold font-display text-text-primary hover:border-violet-500/40 hover:bg-violet-600/10 transition-all duration-300"
                >
                  <LinkedInIcon />
                  LinkedIn
                </a>
                <a
                  href={person.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-white/[0.08] text-sm font-semibold font-display text-text-primary hover:border-cyan-500/40 hover:bg-cyan-600/10 transition-all duration-300"
                >
                  <GitHubIcon />
                  GitHub
                </a>
                <a
                  href={person.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-white/[0.08] text-sm font-semibold font-display text-text-primary hover:border-white/20 hover:bg-white/5 transition-all duration-300"
                >
                  Resume ↗
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Photo */}
          <ScrollReveal direction="right" delay={0.2}>
            <div className="flex justify-center lg:justify-end">
              <motion.div
                ref={photoRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                animate={{
                  rotateX: tilt.x,
                  rotateY: tilt.y,
                }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                style={{ perspective: 1000, transformStyle: "preserve-3d" }}
                className="relative w-72 h-80 md:w-80 md:h-96"
              >
                {/* Glow ring */}
                <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-violet-600/30 to-cyan-500/20 blur-lg" />
                {/* Card */}
                <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10 shadow-card">
                  <Image
                    src={person.photo}
                    alt="Sai Kolla"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="glass rounded-xl p-3 border border-white/10">
                      <p className="font-display font-bold text-sm text-text-primary">
                        Sai Kolla
                      </p>
                      <p className="font-mono text-xs text-text-muted mt-0.5">
                        SWE · AI · ASU CS &#39;25
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating badge */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-4 -right-4 glass rounded-2xl p-3 border border-violet-500/30 shadow-glow-sm"
                >
                  <p className="font-mono text-xs text-violet-400 font-semibold">
                    ISC2 CC
                  </p>
                  <p className="font-mono text-[10px] text-text-muted">Certified</p>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -bottom-4 -left-4 glass rounded-2xl p-3 border border-cyan-500/30 shadow-glow-cyan"
                >
                  <p className="font-mono text-xs text-cyan-400 font-semibold">
                    AWS CCP
                  </p>
                  <p className="font-mono text-[10px] text-text-muted">Certified</p>
                </motion.div>
              </motion.div>
            </div>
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
