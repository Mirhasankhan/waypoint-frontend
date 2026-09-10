"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Container from "@/utils/Container";
import Eyebrow from "./Eyebrow";
import { fadeUp, staggerContainer, staggerFast, viewportOnce } from "./motion";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  score: number;
  archetype: string;
  initials: string;
  color: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "I'd been circling the same career decision for two years. Forty minutes with Axon gave me more clarity than a dozen conversations with friends who just told me what I wanted to hear.",
    name: "Maya R.",
    role: "Product Designer → Founder",
    score: 92,
    archetype: "Strategic Architect",
    initials: "MR",
    color: "from-emerald-500 to-teal-600",
  },
  {
    quote:
      "The report didn't flatter me. It showed me exactly where I wasn't ready to move abroad yet — and what to fix first. That honesty is the whole point.",
    name: "Daniel K.",
    role: "Considering Study Abroad",
    score: 84,
    archetype: "Deliberate Explorer",
    initials: "DK",
    color: "from-violet-500 to-purple-600",
  },
  {
    quote:
      "It felt less like a quiz and more like a sharp mentor asking the right questions. I finally made the switch I'd been avoiding, and it stuck.",
    name: "Priya S.",
    role: "Career Changer, now in Data",
    score: 78,
    archetype: "Grounded Pragmatist",
    initials: "PS",
    color: "from-amber-500 to-orange-500",
  },
];

const Testimonials = () => {
  return (
    <section className="relative overflow-hidden py-20 md:py-28 mesh-gradient-dark">
      {/* Decorative top edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl"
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
            <Eyebrow align="center" tone="dark" className="mb-5">
              Field Notes
            </Eyebrow>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl"
          >
            People who stopped guessing
          </motion.h2>
          <motion.div
            variants={fadeUp}
            className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/8 px-5 py-2.5 backdrop-blur"
          >
            <span className="flex gap-0.5 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </span>
            <span className="text-sm font-semibold text-white">4.9/5</span>
            <span className="text-sm text-white/45">average clarity rating</span>
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerFast}
          className="mt-14 grid gap-5 md:grid-cols-3"
        >
          {testimonials.map((t) => (
            <motion.figure
              key={t.name}
              variants={fadeUp}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/6 p-7 shadow-xl backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10"
            >
              {/* Luminous top border */}
              <div className="absolute inset-x-0 top-0 h-[1.5px] rounded-t-2xl bg-gradient-to-r from-transparent via-primary to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Giant quote mark watermark */}
              <Quote className="absolute -right-2 -top-2 h-20 w-20 rotate-180 text-white/4 transition-colors duration-300 group-hover:text-primary/8" />

              <div className="relative flex items-start justify-between">
                <span className="flex gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/20 px-2.5 py-1 text-xs font-semibold text-primary">
                  {t.score} · {t.archetype}
                </span>
              </div>
              <blockquote className="relative mt-5 flex-1 text-sm leading-relaxed text-white/65">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-white/8 pt-5">
                {/* Colored initials avatar */}
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${t.color} text-xs font-bold text-white shadow-lg`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-display text-sm font-medium text-white">
                    {t.name}
                  </p>
                  <p className="mt-0.5 text-xs text-white/45">{t.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </Container>

      {/* Decorative bottom edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"
      />
    </section>
  );
};

export default Testimonials;
