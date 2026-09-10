"use client";

import { motion } from "framer-motion";
import { Cpu, FileText, MessagesSquare } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Container from "@/utils/Container";
import Eyebrow from "./Eyebrow";
import { fadeUp, staggerContainer, staggerFast, viewportOnce } from "./motion";

type Step = {
  icon: LucideIcon;
  index: string;
  title: string;
  description: string;
};

const steps: Step[] = [
  {
    icon: MessagesSquare,
    index: "01",
    title: "Answer adaptive questions",
    description:
      "Respond to questions that adjust in real time to how you think — no two paths through the assessment are ever alike.",
  },
  {
    icon: Cpu,
    index: "02",
    title: "AI analyzes your full profile",
    description:
      "Our model weighs your answers against thousands of real outcomes, finding the signal beneath your instincts and second-guesses.",
  },
  {
    icon: FileText,
    index: "03",
    title: "Get a personalized report",
    description:
      "Receive a clear readiness score, a map of your strengths and gaps, and the single most important next move to make.",
  },
];

const Method = () => {
  return (
    <section id="method" className="relative overflow-hidden py-20 md:py-28"
      style={{
        background: "linear-gradient(160deg, #f4f0e8 0%, #edf5f1 60%, #f4f0e8 100%)",
      }}
    >
      {/* Decorative glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/30 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 -top-px h-48 w-96 -translate-x-1/2 rounded-full bg-primary/8 blur-3xl"
      />

      <Container className="relative">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.div variants={fadeUp}>
            <Eyebrow align="center" className="mb-5">
              The Axon Method
            </Eyebrow>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl"
          >
            Clarity, in three deliberate moves
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-base leading-relaxed text-ink/60"
          >
            No endless questionnaires or vague horoscopes. Just a focused path
            from where you are to what you should do next.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerFast}
          className="relative mt-20 grid gap-12 md:grid-cols-3 md:gap-8"
        >
          {/* Animated connector line (desktop) */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[16.67%] right-[16.67%] top-9 hidden h-px md:block"
          >
            <div className="h-full bg-gradient-to-r from-primary/20 via-primary/60 to-primary/20" />
            <motion.div
              className="absolute inset-y-0 left-0 bg-primary/80"
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.index}
                variants={fadeUp}
                className="group relative flex flex-col items-center text-center md:items-start md:text-left"
              >
                <div className="relative">
                  {/* Icon container */}
                  <motion.span
                    className="relative z-10 flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-2xl bg-ink text-primary shadow-xl shadow-ink/25 transition-all duration-300 group-hover:bg-ink-700 group-hover:shadow-2xl"
                    whileHover={{ scale: 1.08, rotate: -3 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    style={{
                      boxShadow: "0 8px 32px rgba(20,24,41,0.22), 0 0 0 1px rgba(255,255,255,0.06)",
                    }}
                  >
                    <Icon className="h-6 w-6" />
                  </motion.span>
                  {/* Step number badge */}
                  <motion.span
                    className="absolute -right-2.5 -top-2.5 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-white shadow-md shadow-primary/40"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", delay: 0.3 + i * 0.15, stiffness: 260, damping: 18 }}
                  >
                    {step.index}
                  </motion.span>
                  {/* Glow ring on hover */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ boxShadow: "0 0 0 4px rgba(8,140,106,0.15)" }}
                  />
                </div>
                <h3 className="mt-7 font-display text-xl font-medium text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink/58 md:max-w-none">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
};

export default Method;
