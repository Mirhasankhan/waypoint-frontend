"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { ArrowRight, Check, Sparkles, Zap } from "lucide-react";
import Container from "@/utils/Container";
import Eyebrow from "./Eyebrow";
import { fadeUp, scaleIn, staggerContainer, staggerFast, viewportOnce } from "./motion";

const includes = [
  "A single readiness score, benchmarked against thousands of real outcomes.",
  "Your top strengths and the specific gaps holding you back right now.",
  "One prioritized next step, clear enough to act on today.",
];

const strengths = ["Systems thinking", "Resilience", "Decisiveness"];
const gaps = ["Network depth", "Runway planning"];

/** Counts from 0 → `to` once the element scrolls into view. */
const CountUp = ({ to }: { to: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
    });
    return controls.stop;
  }, [inView, to, count]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
};

const RADIUS = 44;
const CIRC = 2 * Math.PI * RADIUS;
const SCORE = 87;

const ReportPreview = () => {
  return (
    <section className="relative overflow-hidden bg-cream py-20 md:py-28">
      {/* Subtle background texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 50% at 90% 50%, rgba(8,140,106,0.07) 0%, transparent 65%)",
        }}
      />

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left: copy */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={staggerContainer}
          >
            <motion.div variants={fadeUp}>
              <Eyebrow className="mb-5">The Report</Eyebrow>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-display text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl"
            >
              See the shape of your decision before you make it
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-4 text-base leading-relaxed text-ink/60"
            >
              Your report translates a few thoughtful minutes into a clear,
              honest picture — the kind you can actually build a plan around.
            </motion.p>

            <motion.ul variants={staggerFast} initial="hidden" whileInView="show" viewport={viewportOnce} className="mt-8 space-y-3.5">
              {includes.map((item, i) => (
                <motion.li
                  key={item}
                  variants={fadeUp}
                  className="flex items-start gap-3.5 rounded-xl border border-ink/6 bg-white px-4 py-3.5 shadow-sm"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span className="text-sm leading-relaxed text-ink/70">
                    {item}
                  </span>
                </motion.li>
              ))}
            </motion.ul>

            <motion.a
              variants={fadeUp}
              href="#assessments"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group mt-9 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-ink/25 transition-all hover:bg-ink-700"
            >
              Generate your report
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </motion.a>
          </motion.div>

          {/* Right: report card */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={scaleIn}
            className="relative"
          >
            <div
              className="relative overflow-hidden rounded-[28px] p-8 shadow-2xl shadow-ink/35 ring-1 ring-white/10"
              style={{
                background: "linear-gradient(145deg, #1a2035 0%, #0f1520 60%, #091812 100%)",
              }}
            >
              {/* Ambient glows */}
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/30 blur-3xl" />
              <div className="absolute -bottom-16 left-8 h-48 w-48 rounded-full bg-primary/15 blur-3xl" />

              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-2 text-white/70">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                    Readiness Report
                  </span>
                </div>
                <span className="rounded-full border border-white/10 bg-white/8 px-3 py-1 text-[11px] font-medium text-white/65">
                  Career Path Finder
                </span>
              </div>

              {/* Score gauge */}
              <div className="relative mx-auto mt-8 flex h-48 w-48 items-center justify-center">
                <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                  {/* Track */}
                  <circle
                    cx="50" cy="50" r={RADIUS}
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="7"
                  />
                  {/* Glow ring (larger, blurred) */}
                  <motion.circle
                    cx="50" cy="50" r={RADIUS}
                    fill="none"
                    stroke="rgba(8,140,106,0.2)"
                    strokeWidth="14"
                    strokeLinecap="round"
                    strokeDasharray={CIRC}
                    initial={{ strokeDashoffset: CIRC }}
                    whileInView={{ strokeDashoffset: CIRC * (1 - SCORE / 100) }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                  {/* Main arc */}
                  <motion.circle
                    cx="50" cy="50" r={RADIUS}
                    fill="none"
                    stroke="url(#scoreGrad)"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray={CIRC}
                    initial={{ strokeDashoffset: CIRC }}
                    whileInView={{ strokeDashoffset: CIRC * (1 - SCORE / 100) }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                    style={{ filter: "drop-shadow(0 0 8px rgba(8,140,106,0.7))" }}
                  />
                  <defs>
                    <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#4dffc6" />
                      <stop offset="100%" stopColor="#088c6a" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display text-5xl font-semibold text-white">
                    <CountUp to={SCORE} />
                  </span>
                  <span className="mt-1 text-[11px] uppercase tracking-[0.2em] text-primary">
                    Strategic Architect
                  </span>
                </div>
              </div>

              {/* Strengths / gaps */}
              <div className="relative mt-8 grid grid-cols-2 gap-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-white/35">
                    Strengths
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {strengths.map((s, i) => (
                      <motion.span
                        key={s}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.8 + i * 0.12, type: "spring", stiffness: 240, damping: 18 }}
                        className="rounded-full bg-primary/25 px-2.5 py-1 text-xs font-medium text-primary"
                      >
                        {s}
                      </motion.span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-white/35">
                    Gaps to close
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {gaps.map((g, i) => (
                      <motion.span
                        key={g}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 1.0 + i * 0.12, type: "spring", stiffness: 240, damping: 18 }}
                        className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white/60"
                      >
                        {g}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Next step */}
              <div className="relative mt-7 flex items-center gap-3 overflow-hidden rounded-2xl border border-white/8 bg-white/6 px-4 py-4">
                {/* Left accent bar */}
                <div className="absolute inset-y-0 left-0 w-0.5 rounded-l-2xl bg-primary glow-pulse" />
                <div className="pl-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-white/35">
                    Your next step
                  </p>
                  <p className="mt-0.5 text-sm text-white/80">
                    Run three informational interviews this month.
                  </p>
                </div>
                <Zap className="ml-auto h-4 w-4 shrink-0 text-primary" />
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 -top-4 flex items-center gap-2 glass-card-light rounded-2xl px-4 py-2.5 shadow-xl"
            >
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-xs font-semibold text-ink">AI-powered analysis</span>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default ReportPreview;
