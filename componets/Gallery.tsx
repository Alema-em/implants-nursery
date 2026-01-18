"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";

const isMobile =
  typeof window !== "undefined" && window.innerWidth < 768;

const GALLERIES: Record<string, string[]> = {
  indoor: [
    "/gallery/indoor/1.png",
    "/gallery/indoor/2.png",
    "/gallery/indoor/3.png",
  ],
  outdoor: [
    "/gallery/outdoor/1.png",
    "/gallery/outdoor/1.png",
    "/gallery/outdoor/1.png",
  ],
  pots: [
    "/gallery/pots/1.png",
    "/gallery/pots/2.png",
    "/gallery/pots/3.png",
  ],
  landscaping: [
    "/gallery/landscaping/1.jpg",
    "/gallery/landscaping/2.jpg",
  ],
};

const TITLES: Record<string, string> = {
  indoor: "Indoor Plants",
  outdoor: "Outdoor Gardens",
  pots: "Pots & Decor",
  landscaping: "Landscaping",
};

export default function Gallery() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  const images = GALLERIES[slug] ?? [];
  const title = TITLES[slug] ?? "Gallery";

  /* 🎬 Cinematic auto-scroll (FIXED) */
  

  useEffect(() => {
    const el = containerRef.current;
    if(isMobile) return;
    if (!el) return;

    let raf: number;

    const animate = () => {
      if (!paused) {
        el.scrollLeft += 0.3;
        if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 1) {
          el.scrollLeft = 0;
        }
      }
      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [paused]);

  /* ⌨️ Keyboard navigation */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!containerRef.current) return;
      if (e.key === "ArrowRight") containerRef.current.scrollLeft += 400;
      if (e.key === "ArrowLeft") containerRef.current.scrollLeft -= 400;
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  /* ❌ No images fallback */
  if (!images.length) {
    return (
      <div className="h-screen flex items-center justify-center bg-black text-white">
        <button
          onClick={() => router.push("/")}
          className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 transition"
        >
          ← Back to Home
        </button>
      </div>
    );
  }

  return (
    <section className="w-screen h-screen bg-black text-white overflow-hidden">

      {/* 🔝 HEADER */}
      <div className="absolute top-0 left-0 right-0 z-50 px-10 pt-8 flex items-start justify-between">
        <button
          onClick={() => router.back()}
          className="px-4 py-2 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 transition text-sm"
        >
          ← Back
        </button>

        <div className="text-right">
          <p className="text-xs tracking-[0.35em] uppercase text-white/50">
            Collection
          </p>
          <h1 className="mt-2 text-3xl md:text-4xl font-semibold">
            {title}
          </h1>
        </div>
      </div>

      {/* 🎥 CINEMATIC RAIL */}
      <div
        ref={containerRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="
          absolute inset-0
          flex items-center
          gap-28
          px-[12vw]
          overflow-x-scroll overflow-y-hidden
          scroll-smooth no-scrollbar
        "
      >
        {images.map((src, i) => (
          <div
            key={i}
            className="
              min-w-[72vw] h-[78vh]
              rounded-[2.75rem]
              overflow-hidden
              flex-shrink-0
              shadow-[0_50px_140px_rgba(0,0,0,0.75)]
              relative
            "
          >
            <img
              src={src}
              alt=""
              className="w-full h-full object-cover"
              draggable={false}
            />

            {/* vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10 pointer-events-none" />
          </div>
        ))}
      </div>

      {/* 🖱️ SCROLL HINT */}
      <div className="absolute bottom-10 w-full text-center text-white/40 text-sm tracking-wide">
        Use ← → to scroll
      </div>
    </section>
  );
}
