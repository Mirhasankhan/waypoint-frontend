"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ShieldCheck,
  Star,
  Video,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Container from "@/utils/Container";
import Eyebrow from "./Eyebrow";
import { fadeUp, scaleIn, staggerContainer, staggerFast, viewportOnce } from "./motion";
import lawyer from "@/assets/lawyer.jpg";

type BookingStep = { icon: LucideIcon; index: string; label: string; description: string };

const bookingSteps: BookingStep[] = [
  { icon: CalendarClock, index: "01", label: "Pick a time", description: "Browse available slots" },
  { icon: ShieldCheck, index: "02", label: "Pay securely", description: "Stripe-powered checkout" },
  { icon: Video, index: "03", label: "Meet on Zoom", description: "30 or 45-min session" },
];

const Consultation = () => {
  return (
    <section className="relative overflow-hidden bg-cream py-20 md:py-28">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={scaleIn}
          className="relative overflow-hidden rounded-[36px] shadow-2xl shadow-ink/25 ring-1 ring-white/5"
          style={{
            background: "linear-gradient(145deg, #141829 0%, #0d1620 50%, #091812 100%)",
          }}
        >
          {/* Animated ambient orbs */}
          <motion.div
            className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary/30 blur-3xl"
            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="pointer-events-none absolute -bottom-32 right-16 h-80 w-80 rounded-full bg-primary/20 blur-3xl"
            animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />

          {/* Dot grid overlay */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.06) 1px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          />

          <div className="relative grid items-center gap-12 px-8 py-14 md:px-16 md:py-18 lg:grid-cols-2 lg:gap-16">
            {/* Left: copy + steps */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              variants={staggerContainer}
            >
              <motion.div variants={fadeUp}>
                <Eyebrow tone="dark" className="mb-5">
                  1:1 Guidance
                </Eyebrow>
              </motion.div>
              <motion.h2
                variants={fadeUp}
                className="font-display text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl"
              >
                Want to go deeper?{" "}
                <span className="font-normal italic text-primary">
                  Talk to an expert.
                </span>
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="mt-4 max-w-md text-base leading-relaxed text-white/55"
              >
                Bring your report to a real strategist and turn insight into a
                plan. Booking takes under a minute.
              </motion.p>

              {/* Booking steps — horizontal timeline */}
              <motion.div
                variants={staggerFast}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                className="relative mt-10"
              >
                {/* Connector */}
                <div className="absolute left-5 top-5 hidden h-px w-[calc(100%-2.5rem)] bg-white/10 sm:block">
                  <motion.div
                    className="h-full bg-primary/60"
                    initial={{ width: "0%" }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>

                <div className="flex flex-col gap-5 sm:flex-row sm:gap-0">
                  {bookingSteps.map((step, i) => {
                    const Icon = step.icon;
                    return (
                      <motion.div
                        key={step.index}
                        variants={fadeUp}
                        className="flex flex-1 flex-col items-start gap-3 sm:items-center sm:text-center"
                      >
                        <motion.span
                          className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/40"
                          whileHover={{ scale: 1.12 }}
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                          <Icon className="h-4.5 w-4.5" />
                        </motion.span>
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                            {step.index}
                          </p>
                          <p className="text-sm font-semibold text-white">
                            {step.label}
                          </p>
                          <p className="text-xs text-white/40">{step.description}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>

              <motion.a
                variants={fadeUp}
                href="#assessments"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white glow-primary transition-all hover:bg-primary/90"
              >
                Book a Consultation
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </motion.a>
            </motion.div>

            {/* Right: expert card */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              variants={fadeUp}
              className="relative mx-auto w-full max-w-sm"
            >
              {/* Rotating ring accent */}
              <motion.div
                className="pointer-events-none absolute -inset-4 rounded-[40px] border border-primary/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              >
                <span
                  className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
                  style={{ boxShadow: "0 0 12px 3px rgba(8,140,106,0.8)" }}
                />
              </motion.div>

              <div className="rounded-3xl border border-white/10 bg-white/6 p-6 backdrop-blur-sm">
                <div className="flex items-center gap-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl ring-2 ring-primary/30">
                    <Image
                      src={lawyer}
                      alt="Dr. Elena Marsh"
                      fill
                      sizes="64px"
                      className="object-cover"
                      placeholder="blur"
                    />
                  </div>
                  <div>
                    <p className="font-display text-lg font-medium text-white">
                      Dr. Elena Marsh
                    </p>
                    <p className="text-sm text-white/50">
                      Senior Career Strategist
                    </p>
                    <div className="mt-1.5 flex items-center gap-1.5">
                      <span className="flex gap-0.5 text-amber-400">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-current" />
                        ))}
                      </span>
                      <span className="text-xs font-semibold text-white/60">4.9</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white/65">
                    <CheckCircle2 className="h-3 w-3 text-primary" />
                    12+ yrs advising
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white/65">
                    <CheckCircle2 className="h-3 w-3 text-primary" />
                    1,400+ sessions
                  </span>
                </div>

                <div className="mt-6 flex items-end justify-between border-t border-white/8 pt-5">
                  <div>
                    <span className="font-display text-3xl font-semibold text-white">
                      $49
                    </span>
                    <span className="ml-1 text-sm text-white/45">
                      / 45-min session
                    </span>
                  </div>
                  <motion.span
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary/20 px-3 py-1.5 text-xs font-medium text-primary"
                    animate={{ opacity: [1, 0.65, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Available this week
                  </motion.span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default Consultation;
