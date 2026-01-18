"use client";

import { motion } from "framer-motion";

export default function Process() {
  return (
    <section id="process" className="bg-[#f7fbf7] py-20 md:py-20">

      {/* 🌿 HEADER (unchanged) */}
      <div className="max-w-6xl mx-auto px-6 mb-16">
        <p className="text-l tracking-[0.35em] uppercase text-green-600 mb-3">
          Our Process
        </p>

        <h2 className="text-5xl md:text-6xl font-semibold text-gray-900 leading-tight mb-4">
          From Soil to Sanctuary
        </h2>

        <p className="max-w-2xl text-xl md:text-2xl text-gray-700 leading-relaxed">
          A thoughtful process shaped by experience, patience, and care.
        </p>
      </div>

      {/* ❌ CURVED LINE REMOVED */}

      {/* 🪴 STEPS */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-10">

        {/* STEP 1 */}
        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-md min-h-[260px]">
          <p className="text-green-600 font-medium mb-3 text-lg">01</p>
          <h3 className="text-2xl font-semibold text-gray-900 mb-3">
            Understand Your Space
          </h3>
          <p className="text-gray-700 text-lg leading-relaxed">
            We listen first — sunlight, space, lifestyle, and long-term goals.
          </p>
        </div>

        {/* STEP 2 */}
        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-md min-h-[260px]">
          <p className="text-green-600 font-medium mb-3 text-lg">02</p>
          <h3 className="text-2xl font-semibold text-gray-900 mb-3">
            Select the Right Plants
          </h3>
          <p className="text-gray-700 text-lg leading-relaxed">
            Carefully choose plants that thrive — not just survive.
          </p>
        </div>

        {/* STEP 3 */}
        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-md min-h-[260px]">
          <p className="text-green-600 font-medium mb-3 text-lg">03</p>
          <h3 className="text-2xl font-semibold text-gray-900 mb-3">
            Design & Placement
          </h3>
          <p className="text-gray-700 text-lg leading-relaxed">
            Balance layouts that feel natural, timeless, and calming.
          </p>
        </div>

        {/* STEP 4 */}
        <div className="bg-white rounded-3xl p-8 md:p-10 shadow-md min-h-[260px]">
          <p className="text-green-600 font-medium mb-3 text-lg">04</p>
          <h3 className="text-2xl font-semibold text-gray-900 mb-3">
            Care & Guidance
          </h3>
          <p className="text-gray-700 text-lg leading-relaxed">
            Provide guidance so your garden keeps growing beautifully.
          </p>
        </div>

      </div>
    </section>
  );
}
