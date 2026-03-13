"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experience, type Experience } from "@/lib/data";
import ScrollReveal from "./ui/ScrollReveal";

function ExperienceCard({
  item,
  index,
}: {
  item: Experience;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="relative"
    >
      {/* Timeline dot */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-8 flex-col items-center z-10">
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : { scale: 0 }}
          transition={{ duration: 0.4, delay: index * 0.15 + 0.3 }}
          className="w-4 h-4 rounded-full border-2"
          style={{
            borderColor: item.accent,
            backgroundColor: item.accent + "33",
            boxShadow: `0 0 12px ${item.accent}60`,
          }}
        />
      </div>

      {/* Card — alternates left/right on desktop */}
      <div
        className={`md:w-[calc(50%-2rem)] ${
          index % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
        }`}
      >
        <div
          className="glass rounded-2xl p-6 md:p-8 border transition-all duration-300 hover:shadow-glow group"
          style={{ borderColor: "rgba(255,255,255,0.07)" }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = item.accent + "40";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
          }}
        >
          {/* Left glow border */}
          <div
            className="absolute left-0 top-6 bottom-6 w-[3px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ backgroundColor: item.accent }}
          />

          <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
            <div>
              <h3 className="font-display font-bold text-xl text-text-primary leading-tight">
                {item.company}
              </h3>
              <p
                className="font-display font-semibold mt-1"
                style={{ color: item.accent }}
              >
                {item.role}
              </p>
            </div>
            <div className="text-right flex-shrink-0">
              <span className="font-mono text-xs text-text-muted bg-bg rounded-full px-3 py-1 border border-white/[0.07]">
                {item.period}
              </span>
              <p className="font-mono text-xs text-text-muted mt-1.5">
                {item.location}
              </p>
            </div>
          </div>

          <ul className="space-y-2.5">
            {item.bullets.map((bullet, bi) => (
              <li key={bi} className="flex items-start gap-3">
                <span
                  className="mt-2 flex-shrink-0 w-1 h-1 rounded-full"
                  style={{ backgroundColor: item.accent }}
                />
                <p className="text-text-secondary font-body text-sm leading-relaxed">
                  {bullet}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative section-padding overflow-hidden">
      {/* Background */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-violet-600/6 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <span className="section-label">Work Experience</span>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-display font-bold text-[clamp(2rem,4.5vw,3rem)] leading-tight text-text-primary mt-2 mb-4">
            Where I&apos;ve built things.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <p className="text-text-secondary font-body text-base max-w-xl mb-16">
            Production experience across banking infrastructure, full-stack development, and government technology.
          </p>
        </ScrollReveal>

        {/* Timeline */}
        <div className="relative">
          {/* Center line — desktop only */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />

          <div className="flex flex-col gap-12">
            {experience.map((item, i) => (
              <ExperienceCard key={item.company} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
