"use client";

import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <section id="contact"className="relative overflow-hidden bg-[#0f1f17] py-28">
      {/* Soft organic glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-500/20 blur-[160px]" />
        <div className="absolute left-1/4 top-1/3 h-[320px] w-[320px] rounded-full bg-emerald-400/20 blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative mx-auto max-w-4xl px-6 text-center"
      >
        {/* Eyebrow */}
        <p className="mb-6 text-sm font-semibold tracking-widest text-green-400">
          LET’S GROW SOMETHING BEAUTIFUL
        </p>

        {/* Headline */}
        <h2 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
          Turn Your Space Into  
          <span className="block text-green-400">A Living Sanctuary</span>
        </h2>

        {/* Subtext */}
        <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70">
          Whether it’s a quiet corner, a home full of light, or a garden waiting
          to breathe — we’ll help you design a space that feels alive, calm, and
          intentional.
        </p>

        {/* CTA buttons */}
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="https://wa.me/919808572699"
            target="_blank"
            className="group inline-flex items-center gap-2 rounded-full bg-green-500 px-10 py-4 text-base font-medium text-black shadow-lg transition hover:bg-green-400 hover:scale-[1.03] active:scale-95"
          >
            Talk to Us on WhatsApp
            <span className="transition group-hover:translate-x-1">→</span>
          </a>

          <span className="text-sm text-white/50">
            Free guidance • No pressure • Real advice
          </span>
        </div>
      </motion.div>
    </section>
  );
}
