"use client";

import { motion } from "framer-motion";
import { Shuffle, Sparkles, Target, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Container from "@/utils/Container";
import Eyebrow from "./Eyebrow";
import { fadeUp, staggerContainer, staggerFast, viewportOnce } from "./motion";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  accent: string;
  iconBg: string;
};

const features: Feature[] = [
  {
    icon: Shuffle,
    title: "Adaptive, not static",
    description:
      "Every question reshapes the next. The assessment follows your reasoning instead of forcing you down a fixed script.",
    accent: "rgba(8, 140, 106, 0.08)",
    iconBg: "rgba(8, 140, 106, 0.12)",
  },
  {
    icon: Sparkles,
    title: "AI-powered insight",
    description:
      "A model trained on thousands of real decisions surfaces the patterns your gut can feel but can't quite name.",
    accent: "rgba(139, 92, 246, 0.06)",
    iconBg: "rgba(139, 92, 246, 0.12)",
  },
  {
    icon: Target,
    title: "Actionable, not just a score",
    description:
      "You leave with a concrete next move — not a number to interpret and a tab to close five minutes later.",
    accent: "rgba(245, 158, 11, 0.06)",
    iconBg: "rgba(245, 158, 11, 0.12)",
  },
  {
    icon: ShieldCheck,
    title: "Privacy-first by design",
    description:
      "Your answers are yours. We never sell your data, and you can delete your profile in a single click, anytime.",
    accent: "rgba(14, 165, 233, 0.06)",
    iconBg: "rgba(14, 165, 233, 0.12)",
  },
];

const WhyAxon = () => {
  return (
    <section className="relative overflow-hidden bg-cream py-20 md:py-28">
      {/* Large decorative number */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-12 -left-6 select-none font-display text-[16rem] font-semibold leading-none text-ink/[0.025]"
      >
        4×
      </div>

      <Container className="relative">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Left: heading */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={staggerContainer}
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <motion.div variants={fadeUp}>
              <Eyebrow className="mb-5">Why Axon</Eyebrow>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-display text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl"
            >
              Built like a thinking partner, not a quiz
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-4 text-base leading-relaxed text-ink/60"
            >
              Most online tests hand you a label and leave. Axon is built to
              actually move your decision forward — with the rigor of an advisor
              and the patience of a good conversation.
            </motion.p>

            {/* Stat callout */}
            <motion.div
              variants={fadeUp}
              className="mt-8 inline-flex flex-col gap-1 rounded-2xl border border-primary/20 bg-primary/5 px-6 py-5"
            >
              <span className="font-display text-4xl font-semibold text-primary">91%</span>
              <span className="text-sm text-ink/60">
                of users report meaningful clarity within 48 hours of their report.
              </span>
            </motion.div>
          </motion.div>

          {/* Right: 2×2 feature grid */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={staggerFast}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  variants={fadeUp}
                  whileHover={{ y: -4, transition: { duration: 0.22 } }}
                  className="group relative overflow-hidden rounded-2xl border border-ink/8 bg-white p-7 shadow-sm transition-all duration-300 hover:border-transparent hover:shadow-xl"
                >
                  {/* Accent glow on hover */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: feature.accent }}
                  />

                  {/* Shimmer line at top */}
                  <div
                    className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 rounded-t-2xl bg-primary/60 transition-transform duration-500 group-hover:scale-x-100"
                  />

                  <div className="relative">
                    <motion.span
                      className="flex h-12 w-12 items-center justify-center rounded-xl text-primary transition-all duration-300"
                      style={{ background: feature.iconBg }}
                      whileHover={{ scale: 1.1, rotate: 8 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    >
                      <Icon className="h-5 w-5" />
                    </motion.span>
                    <h3 className="mt-5 font-display text-lg font-medium text-ink">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/58">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default WhyAxon;
