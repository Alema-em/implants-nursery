"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";

export default function Hero() {
    

  const { scrollY } = useScroll();
  const [menuOpen, setMenuOpen] = useState(false);

  const bgY = useTransform(scrollY, [0, 500], [0, 60]);
  const bgScale = useTransform(scrollY, [0, 500], [1.05, 1]);

  return (
    <section
      id="home"
      className="relative h-screen w-full overflow-hidden"
      style={{
        cursor: "url('/assets/cursor/leaf.png') 32 32, auto",
      }}
    >
      {/* 🌿 BACKGROUND */}
      <motion.div
        className="absolute inset-0
  bg-cover
  bg-[50%_45%]
  sm:bg-center md:bg-centre"
        style={{
          backgroundImage: "url('/assets/hero/nursery.png')",
          y: bgY,
          scale: bgScale,
        }}
        initial={{ scale: 1.15, y: 40, opacity: 0 }}
        animate={{ scale: 1.05, y: 0, opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      />

      {/* ☀️ LIGHT */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ opacity: [0.06, 0.12, 0.06] }}
        transition={{ duration: 7, repeat: Infinity }}
        style={{
          background:
            "radial-gradient(circle at 65% 18%, rgba(255,255,220,0.4), transparent 65%)",
        }}
      />

      {/* 🍔 MOBILE + iPAD MENU BUTTON */}
      <button
        onClick={() => setMenuOpen(true)}
        className="
          absolute top-10 sm:top-6 right-6 z-50
            w-12 h-12 rounded-full
            bg-black/40 backdrop-blur-md
            flex items-center justify-center
            lg:hidden
        "
      >
        <span className="block w-5 h-[2px] bg-white mb-1" />
        <span className="block w-5 h-[2px] bg-white mb-1" />
        <span className="block w-5 h-[2px] bg-white" />
      </button>

      {/* 🌿 DESKTOP NAV ONLY */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <div className="relative mx-auto h-full max-w-[900px]">
          <motion.nav
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="
              hidden lg:flex
              pointer-events-auto
              absolute bottom-24 left-1/2 -translate-x-1/2
              items-center gap-24
              rounded-full
              bg-gradient-to-r from-black/45 via-black/35 to-black/45
              backdrop-blur-xl
              px-28 py-5
              shadow-[0_30px_80px_rgba(0,0,0,0.5)]
            "
          >
            {[
              { label: "About", id: "about" },
              { label: "Services", id: "services" },
              { label: "Process", id: "process" },
              { label: "Testimonials", id: "testimonials" },
              { label: "Location", id: "map" },
              { label: "Contact", id: "contact" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() =>
                  document.getElementById(item.id)?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className="
                  text-sm font-medium tracking-[0.22em]
                  uppercase text-white/90
                  hover:text-green-400 transition
                "
              >
                {item.label}
              </button>
            ))}
          </motion.nav>
        </div>
      </div>

      {/* 📱 MOBILE + iPAD FULLSCREEN MENU */}
      {menuOpen && (
        <div className="fixed inset-0 z-[999] bg-black/85 backdrop-blur-2xl lg:hidden">
          <button
            onClick={() => setMenuOpen(true)}
            className="
                md:hidden
                fixed
                top-6 right-6
                z-50
                w-12 h-12
                rounded-full
                bg-black/40
                backdrop-blur-md
                flex flex-col
                items-center justify-center
                gap-1.5
            "
            >
            <span className="w-5 h-[2px] bg-white rounded-full" />
            <span className="w-5 h-[2px] bg-white rounded-full" />
            <span className="w-5 h-[2px] bg-white rounded-full" />
            </button>


          <nav className="h-full flex flex-col items-center justify-center gap-10">
            {[
              { label: "About", id: "about" },
              { label: "Services", id: "services" },
              { label: "Process", id: "process" },
              { label: "Testimonials", id: "testimonials" },
              { label: "Location", id: "map" },
              { label: "Contact", id: "contact" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  document
                    .getElementById(item.id)
                    ?.scrollIntoView({ behavior: "smooth" });
                  setMenuOpen(false);
                }}
                className="
                  text-white text-2xl md:text-3xl
                  tracking-widest uppercase
                  hover:text-green-400 transition
                "
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </section>
  );
}
