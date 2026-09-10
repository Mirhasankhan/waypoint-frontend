"use client";

import { motion } from "framer-motion";
import { ArrowRight, Compass } from "lucide-react";
import Container from "@/utils/Container";
import Eyebrow from "./Eyebrow";
import { blurIn, fadeUp, staggerContainer, viewportOnce } from "./motion";

const words = ["Your", "next", "chapter", "starts", "with"];

const FinalCta = () => {
  return (
    <section className="relative overflow-hidden py-28 md:py-36 mesh-gradient-dark">
      {/* Large radial bloom */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/18 blur-[140px]"
        animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(8,140,106,0.15),transparent_55%)]" />

      {/* Dot grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.055) 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Concentric rings */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        {[560, 400, 260].map((size, i) => (
          <motion.div
            key={size}
            className="absolute rounded-full"
            style={{
              height: size,
              width: size,
              left: -size / 2,
              top: -size / 2,
              border: `1px solid rgba(8, 140, 106, ${0.06 + i * 0.03})`,
            }}
            animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
            transition={{
              duration: 55 + i * 22,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <span
              className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/80"
              style={{ boxShadow: "0 0 8px 2px rgba(8,140,106,0.6)" }}
            />
          </motion.div>
        ))}
      </div>

      <Container className="relative">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="mx-auto max-w-2xl text-center"
        >
          {/* Icon */}
          <motion.div
            variants={fadeUp}
            className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/30 bg-primary/15 text-primary glow-pulse"
          >
            <Compass className="h-7 w-7" />
          </motion.div>

          <motion.div variants={fadeUp}>
            <Eyebrow align="center" tone="dark" className="mb-6">
              Start Here
            </Eyebrow>
          </motion.div>

          <motion.h2
            variants={blurIn}
            className="font-display text-4xl font-medium leading-[1.06] tracking-tight text-white sm:text-5xl"
          >
            {words.map((word, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}&nbsp;
              </motion.span>
            ))}
            <motion.span
              className="font-normal italic shimmer-text inline-block"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + words.length * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              clarity.
            </motion.span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-white/55 sm:text-lg"
          >
            Take the assessment, read your report, and — if you want — bring it
            to an expert. The whole path is built to move you forward.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-11 flex flex-wrap items-center justify-center gap-4"
          >
            <motion.a
              href="#assessments"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-white glow-primary transition-all hover:bg-primary/90"
            >
              Start Your Assessment
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </motion.a>
            <motion.a
              href="#assessments"
              whileHover={{ scale: 1.02, borderColor: "rgba(255,255,255,0.35)" }}
              className="inline-flex items-center gap-2 rounded-full border border-white/18 px-8 py-4 text-sm font-semibold text-white/80 backdrop-blur transition-all hover:text-white"
            >
              Book a Consultation
            </motion.a>
          </motion.div>

          {/* Trust signals */}
          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-white/35"
          >
            <span>✦ No credit card to start</span>
            <span>✦ Results in under 25 min</span>
            <span>✦ Delete anytime</span>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};

export default FinalCta;
