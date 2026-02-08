"use client";

export default function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <footer className="bg-gradient-to-b from-[#0b1f14] to-[#08140e] text-white">
      <div className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">

        {/* LEFT */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Implants Nursery</h3>
          <p className="text-white/70 leading-relaxed max-w-sm">
            We design living spaces that feel calm, intentional and alive 
            through thoughtful plant selection, balance and long-term care.
          </p>
        </div>

        {/* MIDDLE — EXPLORE */}
        <div>
          <h4 className="text-green-400 tracking-widest text-sm mb-6">
            EXPLORE
          </h4>
          <ul className="space-y-4 text-white/80">
            {[
              { label: "Home", id: "home" },
              { label: "Services", id: "services" },
              { label: "Process", id: "process" },
              { label: "Testimonials", id: "testimonials" },
              {label:"Find Us",id:"map",}
            ].map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollTo(item.id)}
                  className="
                    hover:text-green-400
                    transition
                    tracking-wide
                  "
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT — CONTACT */}
        <div>
          <h4 className="text-green-400 tracking-widest text-sm mb-6">
            CONTACT
          </h4>

          <p className="text-white/70 mb-3">
            145 Civil Lines, Bareilly, India – 243001
          </p>

          <p className="text-white/70 mb-3">
            implantsnursery@gmail.com
          </p>

          <p className="text-white/70 mb-6">
            +91 98085 72699
          </p>

          <div className="flex gap-4">
            <a
              href="https://instagram.com/implantsnurseryup"
              target="_blank"
              className="px-5 py-2 rounded-full bg-green-500 text-black font-medium"
            >
              Instagram →
            </a>

            <a
              href="https://wa.me/919808572699"
              target="_blank"
              className="px-5 py-2 rounded-full bg-green-500 text-black font-medium"
            >
              WhatsApp →
            </a>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/10 py-6 text-sm text-white/50 flex justify-between px-6 max-w-6xl mx-auto">
        <span>© 2026 Implants. All rights reserved.</span>
        <span>Designed by Alema Emran </span>
      </div>
    </footer>
  );
}
