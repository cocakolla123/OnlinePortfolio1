"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skillCategories, certifications } from "@/lib/data";
import ScrollReveal from "./ui/ScrollReveal";

function SkillPill({
  skill,
  delay,
  accent = "#7c3aed",
}: {
  skill: string;
  delay: number;
  accent?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.4, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{
        y: -3,
        scale: 1.04,
        transition: { duration: 0.2, ease: "easeOut" },
      }}
      className="relative px-4 py-2 rounded-full font-mono text-sm border border-white/[0.08] glass text-text-secondary cursor-default select-none group transition-colors duration-300 hover:text-text-primary hover:border-violet-500/30"
      style={{}}
    >
      {/* Hover glow */}
      <span
        className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(ellipse at center, ${accent}18, transparent 70%)`,
        }}
      />
      <span className="relative z-10">{skill}</span>
    </motion.div>
  );
}

function CertificationCard({
  cert,
  index,
}: {
  cert: (typeof certifications)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: 0.1 * index, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="glass rounded-2xl p-5 border transition-all duration-300 cursor-default group"
      style={{ borderColor: "rgba(255,255,255,0.07)" }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = cert.accent + "40";
        (e.currentTarget as HTMLElement).style.boxShadow = `0 0 24px ${cert.accent}25`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
      }}
    >
      <div className="flex items-start gap-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
          style={{ backgroundColor: cert.accent + "20", color: cert.accent }}
        >
          {cert.issuer === "ISC2" ? "🔐" : "☁️"}
        </div>
        <div>
          <p className="font-display font-semibold text-sm text-text-primary leading-tight">
            {cert.name}
          </p>
          <p className="font-mono text-xs mt-1" style={{ color: cert.accent }}>
            {cert.issuer}
          </p>
          <p className="font-mono text-xs text-text-muted mt-0.5">{cert.period}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="relative section-padding overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <span className="section-label">Technical Skills</span>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-display font-bold text-[clamp(2rem,4.5vw,3rem)] leading-tight text-text-primary mt-2 mb-4">
            The stack I build with.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <p className="text-text-secondary font-body text-base max-w-xl mb-14">
            Full-stack, cloud-native, and AI-capable — from REST APIs to fine-tuned language models.
          </p>
        </ScrollReveal>

        {/* Skill categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
          {skillCategories.map((cat, ci) => (
            <ScrollReveal key={cat.label} delay={0.05 * ci}>
              <div>
                <h3 className="font-mono text-xs tracking-widest uppercase text-text-muted mb-4 flex items-center gap-2">
                  <span
                    className="w-4 h-px"
                    style={{
                      background: ci % 2 === 0
                        ? "linear-gradient(90deg, #7c3aed, #06b6d4)"
                        : "linear-gradient(90deg, #06b6d4, #7c3aed)",
                    }}
                  />
                  {cat.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, si) => (
                    <SkillPill
                      key={skill}
                      skill={skill}
                      delay={0.05 * ci + 0.04 * si}
                      accent={ci % 2 === 0 ? "#7c3aed" : "#06b6d4"}
                    />
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Certifications */}
        <ScrollReveal>
          <h3 className="font-mono text-xs tracking-widest uppercase text-text-muted mb-6 flex items-center gap-2">
            <span className="w-4 h-px bg-gradient-to-r from-violet-600 to-cyan-500" />
            Certifications
          </h3>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
          {certifications.map((cert, i) => (
            <CertificationCard key={cert.name} cert={cert} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
