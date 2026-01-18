"use client";

import Link from "next/link";

const galleries = [
  {
    slug: "indoor",
    title: "Indoor Plants",
    image: "/gallery/indoor/1.png",
  },
  {
    slug: "outdoor",
    title: "Outdoor Gardens",
    image: "/gallery/outdoor/1.png",
  },
  {
    slug: "pots",
    title: "Pots & Decor",
    image: "/gallery/pots/1.png",
  },
  {
    slug: "landscaping",
    title: "Landscaping",
    image: "/gallery/landscaping/1.png",
  },
];

export default function GalleryPreview() {
  return (
    <section
      id="services"
      className="w-full bg-[#f7fbf7] py-16"
    >
      {/* 🌿 SECTION HEADING */}
<div className="pt-16 pb-12">
  <div className="max-w-6xl mx-auto px-6 mb-10 text-center">
    <p className="text-xl tracking-[0.35em] uppercase text-green-600 mb-3 opacity-80 mt-1 text-sm md:text-base">
      What We Do
    </p>

    <h2 className="text-4xl md:text-6xl font-semibold text-gray-900 leading-tight mb-4">
      Spaces We Design & Grow
    </h2>

    <p className="max-w-2xl mx-auto text-xl md:text-2xl text-gray-700 leading-relaxed opacity-80 mt-1 text-sm md:text-base">
      Thoughtfully designed plant spaces — tailored for homes, gardens,
      workspaces, and everything in between.
    </p>
  </div>
</div>

      {/* 🌱 GALLERY GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto px-6 auto-rows-[55vh] md:h-screen">
        {galleries.map((g) => (
          <Link
            key={g.slug}
            href={`/gallery/${g.slug}`}
            className="group relative rounded-3xl overflow-hidden h-[42vh]"
          >
            {/* IMAGE */}
            <img
              src={g.image}
              alt={g.title}
              className="
                w-full h-full object-cover
                transition-transform duration-[700ms] ease-out
                group-hover:scale-105
              "
            />

            {/* DARK GRADIENT OVERLAY */}
            <div
              className="
                absolute inset-0
                bg-gradient-to-t
                from-black/60
                via-black/20
                to-transparent
              "
            />

            {/* TEXT */}
            <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 text-white z-10">
              <h3 className="text-4xl md:text-5xl font-semibold">
                {g.title}
              </h3>
              <p className="mt-2 text-sm tracking-wide opacity-80">
                Explore →
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
