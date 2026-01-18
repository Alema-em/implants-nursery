"use client";

import { motion } from "framer-motion";

const services = [
  {
    id: "indoor",
    title: "Indoor Plants",
    description:
      "Low-maintenance plants that bring calm and freshness into homes and offices.",
    badge: "INDOOR",
    gradient: "from-emerald-50 via-emerald-100 to-emerald-200",
  },
  {
    id: "outdoor",
    title: "Outdoor Plants",
    description:
      "Flowering, shade, and decorative plants for gardens and open spaces.",
    badge: "OUTDOOR",
    gradient: "from-green-50 via-green-100 to-green-200",
  },
  {
    id: "pots",
    title: "Pots & Planters",
    description:
      "Ceramic, plastic, and decorative pots that complement every plant.",
    badge: "POTS",
    gradient: "from-lime-50 via-lime-100 to-lime-200",
  },
  {
    id: "landscaping",
    title: "Landscaping & Grass Layering",
    description:
      "Complete garden design and lawn development by experienced hands.",
    badge: "LANDSCAPING",
    gradient: "from-emerald-100 via-emerald-200 to-emerald-300",
  },
];

export default function Services() {
  return (
    <motion.section
      className="bg-[#f7fbf8] py-40"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div id="services" className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-green-600 font-semibold tracking-wide">
            WHAT WE OFFER
          </p>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900">
            Plants & Garden Services
          </h2>
          <p className="mt-6 text-[17px] leading-relaxed text-gray-600">
            Thoughtfully grown plants and carefully designed gardens, created
            with love for nature and years of experience.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-24">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                ease: "easeOut",
                delay: i * 0.08,
              }}
              whileHover={{
                y: -6,
                boxShadow: "0 30px 60px rgba(0,0,0,0.12)",
              }}
              className={`
                relative
                overflow-hidden
                rounded-3xl
                p-10
                bg-gradient-to-b ${service.gradient}
                border border-black/5
              `}
            >
              {/* Badge */}
              <div className="absolute top-6 left-6 text-xs font-semibold tracking-widest text-green-700">
                {service.badge}
              </div>

              {/* Content */}
              <div className="relative z-10 mt-20">
                <h3 className="text-2xl font-semibold text-gray-900">
                  {service.title}
                </h3>
                <p className="mt-4 text-gray-700 leading-relaxed max-w-sm">
                  {service.description}
                </p>
              </div>

              {/* Soft glow */}
              <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-white/40" />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-32 text-center">
          <h3 className="text-2xl font-semibold text-gray-900">
            Not sure what suits your space?
          </h3>
          <p className="mt-3 text-gray-600">
            We’ll help you choose plants that truly belong.
          </p>

          <a
            href="https://wa.me/919808572699"
            target="_blank"
            className="inline-block mt-8 rounded-full bg-green-600 px-12 py-4 text-lg font-medium text-white shadow-lg hover:bg-green-500 hover:scale-[1.04] active:scale-95 transition"
          >
            Talk to Us on WhatsApp
          </a>
        </div>
      </div>
    </motion.section>
  );
}
