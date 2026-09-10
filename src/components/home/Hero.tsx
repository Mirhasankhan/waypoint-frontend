"use client";

import { motion } from "framer-motion";
import { ArrowRight, Compass, Play, Star, TrendingUp } from "lucide-react";
import Container from "@/utils/Container";
import Eyebrow from "./Eyebrow";
import { blurIn, fadeUp, staggerContainer, scaleIn, staggerFast } from "./motion";

const Hero = () => {
  return (
    <section className="relative overflow-hidden mesh-gradient-dark min-h-[90vh] flex items-center">
      {/* Background decoration */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.04) 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-48 -top-48 h-[640px] w-[640px] rounded-full bg-primary/20 blur-[140px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 bottom-0 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[120px]"
      />

      <Container className="relative w-full">
        <div className="grid items-center gap-14 py-20 md:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          {/* Left: copy */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={staggerContainer}
            className="max-w-xl"
          >
            <motion.div variants={fadeUp}>
              <Eyebrow tone="dark" className="mb-7">
                <span className="inline-flex items-center gap-1.5">
                  <Compass className="h-3.5 w-3.5" />
                  The Cartography of Clarity
                </span>
              </Eyebrow>
            </motion.div>

            <motion.h1
              variants={blurIn}
              className="font-display text-[2.9rem] font-medium leading-[1.03] tracking-tight text-white sm:text-5xl lg:text-[3.9rem]"
            >
              Find Clarity
              <br />
              Before You{" "}
              <span className="font-normal italic shimmer-text">Leap.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-base leading-relaxed text-white/55 sm:text-lg"
            >
              Axon Pathways turns life&apos;s biggest forks in the road into a
              guided, evidence-based assessment — helping you measure your true
              readiness for career shifts, founding a startup, studying abroad,
              and every decision that actually matters.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="/assessment"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white glow-primary transition-all hover:bg-primary/90"
              >
                Start Your Assessment
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </motion.a>
              <motion.a
                href="#method"
                whileHover={{ scale: 1.02 }}
                className="group inline-flex items-center gap-3 rounded-full border border-white/15 px-5 py-4 text-sm font-semibold text-white/80 backdrop-blur transition-all hover:border-white/30 hover:text-white"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10">
                  <Play className="h-3 w-3 fill-current" />
                </span>
                See How It Works
              </motion.a>
            </motion.div>

            {/* Social proof */}
            <motion.div
              variants={staggerFast}
              initial="hidden"
              animate="show"
              className="mt-11 flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              <motion.div variants={fadeUp} className="flex items-center gap-2.5">
                <div className="flex gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-white">4.8/5</span>
                <span className="text-sm text-white/40">from 1,243+ reviews</span>
              </motion.div>
              <span className="hidden h-4 w-px bg-white/15 sm:block" />
              <motion.div variants={fadeUp} className="flex items-baseline gap-2">
                <TrendingUp className="h-4 w-4 text-primary" />
                <span className="font-display text-lg font-semibold text-white">
                  10,240
                </span>
                <span className="text-sm text-white/40">lives reoriented</span>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right: visual */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={scaleIn}
            className="relative mx-auto w-full max-w-md lg:mr-0"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

const HeroVisual = () => {
  return (
    <div className="relative">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[32px] shadow-2xl shadow-black/40 ring-1 ring-white/10"
        style={{
          background: "linear-gradient(145deg, #1b2036 0%, #0f1420 60%, #0a1a14 100%)",
        }}
      >
        {/* glows */}
        <div className="absolute -left-12 top-8 h-64 w-64 rounded-full bg-primary/50 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-primary/25 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_30%,rgba(255,255,255,0.06),transparent_55%)]" />

        {/* dot grid overlay */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.08) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* concentric rings */}
        <div className="absolute inset-0 flex items-center justify-center">
          {[280, 210, 150, 90].map((size, i) => (
            <motion.div
              key={size}
              className="absolute rounded-full"
              style={{
                height: size,
                width: size,
                border: `1px solid rgba(8, 140, 106, ${0.12 + i * 0.05})`,
              }}
              animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
              transition={{
                duration: 35 + i * 14,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <span
                className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
                style={{ boxShadow: "0 0 16px 4px rgba(8,140,106,0.9)" }}
              />
            </motion.div>
          ))}
          {/* core */}
          <motion.div
            className="relative flex h-24 w-24 items-center justify-center rounded-full"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{
              background: "linear-gradient(135deg, #088c6a 0%, #2b645c 100%)",
              boxShadow: "0 0 50px 10px rgba(8,140,106,0.5)",
            }}
          >
            <Compass className="h-9 w-9 text-white" />
          </motion.div>
        </div>

        {/* caption inside card */}
        <div className="absolute inset-x-6 bottom-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-primary">
            Decision Mapping
          </p>
          <p className="mt-1 text-sm text-white/60">
            Every answer moves a point on your readiness map.
          </p>
        </div>
      </div>

      {/* floating pill: quiz progress */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-4 top-10 glass-card-light rounded-2xl px-4 py-3 shadow-2xl"
      >
        <p className="text-[10px] font-semibold uppercase tracking-wider text-ink/50">
          Readiness Quiz
        </p>
        <div className="mt-2 flex items-center gap-2.5">
          <div className="h-1.5 w-24 overflow-hidden rounded-full bg-ink/10">
            <motion.div
              className="h-full rounded-full bg-primary"
              initial={{ width: "0%" }}
              animate={{ width: "60%" }}
              transition={{ duration: 1.5, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <span className="text-xs font-bold text-ink">12/20</span>
        </div>
      </motion.div>

      {/* floating card: score */}
      <motion.div
        animate={{ y: [0, 11, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-6 -left-4 flex items-center gap-3.5 glass-card-light rounded-2xl px-4 py-3.5 shadow-2xl"
      >
        <motion.div
          className="relative flex h-12 w-12 items-center justify-center rounded-full"
          style={{ background: "rgba(8, 140, 106, 0.12)" }}
          animate={{ boxShadow: ["0 0 0px rgba(8,140,106,0)", "0 0 18px 4px rgba(8,140,106,0.4)", "0 0 0px rgba(8,140,106,0)"] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-sm font-bold text-primary">87</span>
        </motion.div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-ink/45">
            Readiness Score
          </p>
          <p className="text-sm font-semibold text-ink">Strategic Architect</p>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
