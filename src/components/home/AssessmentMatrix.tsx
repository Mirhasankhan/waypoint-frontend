"use client";

import { motion } from "framer-motion";
import { ArrowRight, Clock, Compass, Plane, Repeat, Rocket } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Container from "@/utils/Container";
import Eyebrow from "./Eyebrow";
import { fadeUp, staggerContainer, staggerFast, viewportOnce } from "./motion";

type Assessment = {
  icon: LucideIcon;
  title: string;
  description: string;
  time: string;
  gradient: string;
  glow: string;
};

const assessments: Assessment[] = [
  {
    icon: Compass,
    title: "Career Path Finder",
    description: "Map the roles that fit how you actually think, decide, and work.",
    time: "15–20 min",
    gradient: "from-emerald-500/20 to-teal-500/10",
    glow: "rgba(16, 185, 129, 0.3)",
  },
  {
    icon: Rocket,
    title: "Startup Founder Readiness",
    description: "Gauge your tolerance for risk, ambiguity, and building from zero.",
    time: "20–25 min",
    gradient: "from-violet-500/15 to-purple-500/10",
    glow: "rgba(139, 92, 246, 0.3)",
  },
  {
    icon: Plane,
    title: "Study Abroad Fit",
    description: "Weigh academic, cultural, and financial readiness for life overseas.",
    time: "15–18 min",
    gradient: "from-sky-500/15 to-blue-500/10",
    glow: "rgba(14, 165, 233, 0.3)",
  },
  {
    icon: Repeat,
    title: "Career Change Readiness",
    description: "Test whether switching lanes now is a leap forward — or a stumble.",
    time: "18–22 min",
    gradient: "from-amber-500/15 to-orange-500/10",
    glow: "rgba(245, 158, 11, 0.3)",
  },
];

const AssessmentMatrix = () => {
  return (
    <section id="assessments" className="relative overflow-hidden bg-cream py-20 md:py-28">
      {/* Subtle grid lines */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(20,24,41,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(20,24,41,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <Container className="relative">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <motion.div variants={fadeUp}>
              <Eyebrow className="mb-5">The Assessment Matrix</Eyebrow>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-display text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl"
            >
              Choose your line of inquiry
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-4 text-base leading-relaxed text-ink/60"
            >
              Four guided assessments, each engineered to surface the readiness
              you can&apos;t feel through gut instinct alone.
            </motion.p>
          </div>
          <motion.a
            variants={fadeUp}
            href="#method"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-ink/12 bg-white px-5 py-2.5 text-sm font-semibold text-ink shadow-sm transition-all hover:border-primary/40 hover:text-primary hover:shadow-md"
          >
            How they work
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </motion.a>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerFast}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {assessments.map((item) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.title}
                href="#assessments"
                variants={fadeUp}
                whileHover={{ y: -8, transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] } }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink/8 bg-white shadow-sm transition-all duration-300 hover:border-transparent hover:shadow-2xl"
                style={{ "--glow": item.glow } as React.CSSProperties}
              >
                {/* Gradient fill on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />

                {/* Top glow bar */}
                <div
                  className="absolute inset-x-0 top-0 h-[2px] rounded-t-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: `linear-gradient(90deg, transparent, var(--glow), transparent)` }}
                />

                <div className="relative flex h-full flex-col p-6">
                  <motion.span
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:shadow-lg"
                    whileHover={{ rotate: [0, -8, 8, 0] }}
                    transition={{ duration: 0.4 }}
                  >
                    <Icon className="h-5 w-5" />
                  </motion.span>
                  <h3 className="mt-5 font-display text-lg font-medium text-ink transition-colors group-hover:text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/55">
                    {item.description}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-ink/8 pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs text-ink/45">
                      <Clock className="h-3.5 w-3.5" />
                      {item.time}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                      Start
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
};

export default AssessmentMatrix;
