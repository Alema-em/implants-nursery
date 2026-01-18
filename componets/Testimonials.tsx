"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Kaajal Dasgupta",
    role: "Regular Customer",
    quote:
      "One of the Best Nursery having a good collection of seasonal flowering plants, decorative plants ,Bonsai and a special section for ceramic Pots.The shop also has all gardening accessories including tools and organic fertilizers.With expertise since decades it has maintained good collection and service.They also provide service for Landscape gardens, Vertical gardens and Terrace gardens.",
  },
  {
    name: "Deepak Rastogi",
    role: "Regular Customer",
    quote:
      "The collection is amazing with genuine price with lots of varieties.I purchased many plants from here and I still connect with Implants nursery. Plant lovers should visit.",
  },
  {
    name: "Neha Verma",
    role: "Villa Resident",
    quote:
      "It’s not just gardening, it’s design. Our garden finally feels complete and peaceful.",
  },
  {
    name: "Kunal Kapoor",
    role: "Studio Founder",
    quote:
      "Low maintenance, high impact. Exactly what we needed for a creative space.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-[#f7fbf8] py-32">
      {/* Soft organic background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/3 h-[420px] w-[420px] rounded-full bg-green-300/25 blur-[140px]" />
        <div className="absolute right-1/4 bottom-1/4 h-[420px] w-[420px] rounded-full bg-emerald-200/25 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto mb-24 max-w-3xl text-center"
        >
          <p className="text-sm font-semibold tracking-widest text-green-600">
            WORDS FROM OUR CLIENTS
          </p>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900">
            Spaces That Feel Alive
          </h2>
          <p className="mt-6 text-lg text-gray-600">
            Real stories from people who trusted us with their homes and gardens.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid gap-12 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.9,
                delay: i * 0.12,
                ease: "easeOut",
              }}
              animate={{ y: [0, -6, 0] }}
              style={{
                animationDuration: `${10 + i * 2}s`,
                animationIterationCount: "infinite",
              }}
              className="
                group
                relative
                rounded-3xl
                bg-gradient-to-br from-white via-white to-green-50/60
                p-10
                shadow-xl
                border border-green-100
                backdrop-blur-md
              "
            >
              {/* Left accent line */}
              <span className="absolute left-0 top-10 h-[60%] w-1 rounded-full bg-gradient-to-b from-green-500 to-emerald-400" />

              {/* Quote icon (subtle, embedded) */}
              <span className="mb-6 inline-block text-4xl text-green-400/40">
                ❝
              </span>

              <p className="text-lg leading-relaxed text-gray-700">
                {t.quote}
              </p>

              <div className="mt-8 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-900">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>

                {/* Bottom accent */}
                <span className="h-1 w-12 rounded-full bg-gradient-to-r from-green-500 to-emerald-400 transition-all group-hover:w-16" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
