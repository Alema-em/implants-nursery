"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about"className="relative bg-[#f7fbf7] py-28 px-6">
      <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* 🌿 TEXT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <p className="text-green-700 font-semibold tracking-wide uppercase">
            About Implants Nursery
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            A Family-Run Nursery  
            <br className="hidden md:block" />
            Rooted in Nature
          </h2>

          <p className="mt-6 text-lg text-gray-700 leading-relaxed">
            Implants Nursery is a family-owned plant nursery based in Bareilly,
            dedicated to bringing healthy plants, beautiful gardens and
            peaceful green spaces into homes and workplaces.
          </p>

          <p className="mt-4 text-lg text-gray-700 leading-relaxed">
            From indoor and outdoor plants to pots and landscaping, we combine years of hands-on experience with a
            deep love for nature.
          </p>

          <p className="mt-4 text-lg text-gray-700 leading-relaxed">
            Every plant we grow and every garden we design reflects our belief
            that greenery is not a luxury — it’s a way of life.
          </p>

          {/* 🌱 HIGHLIGHTS */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
        

  {[
    {
      title: "Healthy Plants",
      desc: "Carefully grown and nurtured",
    },
    {
      title: "Local Expertise",
      desc: "Years of hands-on experience",
    },
    {
      title: "Personal Guidance",
      desc: "Real advice, real people",
    },
  ].map((item, i) => (
    
    <div
        

      key={i}
    className="rounded-2xl bg-white/70 px-6 py-5 shadow-sm backdrop-blur-sm
             transition-all duration-300
             hover:-translate-y-1 hover:shadow-lg"
>

      
    
      <p className="font-semibold text-green-700">{item.title}</p>
      <p className="mt-1 text-sm text-gray-600">{item.desc}</p>
    </div>
  ))}
</div>

        </motion.div>

        {/* 🌼 IMAGE / VISUAL BLOCK */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative"
        >
          <div className="aspect-[4/5] w-full rounded-3xl overflow-hidden shadow-2xl bg-green-200">
            {/* Optional image – add later if you want */}
            <img
              src="/assets/about/nursery-about.jpeg"
              alt="Implants Nursery garden"
              className="h-full w-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>

          {/* 🌿 Decorative leaf */}
          <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-green-300/40 blur-2xl" />
        </motion.div>
      </div>
    </section>
  );
}
