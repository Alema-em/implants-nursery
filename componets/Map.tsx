"use client";

export default function Map() {
  return (
    <section
      id="map"
      className="w-full bg-[#f7fbf7] py-24"
    >
      {/* SECTION HEADER */}
      <div className="max-w-6xl mx-auto px-6 mb-14">
        <p className="text-green-600 tracking-[0.3em] text-sm uppercase mb-4">
          Find Us
        </p>

        <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-4">
          Visit Implants Nursery
        </h2>

        <p className="text-lg text-gray-600 max-w-2xl">
          Come experience our plants in person — carefully grown, thoughtfully placed,
          and ready to transform your space.
        </p>
      </div>

      {/* MAP CONTAINER */}
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <div
          className="
            w-full
            h-[420px]
            sm:h-[320px]
            md:h-[420px]
            rounded-3xl
            overflow-hidden
            shadow-[0_30px_80px_rgba(0,0,0,0.15)]
          "
        >
          <iframe
            src="https://www.google.com/maps?q=145%20Civil%20Lines%20Bareilly%20India&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
