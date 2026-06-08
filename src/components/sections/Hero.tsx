import Link from "next/link";
import { SITE, STATS } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative h-screen min-h-screen overflow-hidden">

      {/* Arka plan fotoğrafı */}
      <div className="absolute inset-0">
        <img
          src="/hero-villa.jpg"
          alt="Narçiçeği Villaları"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Karartma overlay */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.2) 100%)" }} />

      {/* Gold alt çizgi */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gold opacity-60" />

      {/* İçerik */}
      <div className="absolute inset-0 flex flex-col justify-between px-8 lg:px-16 py-8">

        {/* Üst — navbar alanı (Navbar fixed olduğu için boş) */}
        <div />

        {/* Alt — ana içerik */}
        <div>
          {/* Etiket */}
          <div className="flex items-center gap-3 mb-6">
            <span className="block w-8 h-px bg-gold" />
            <span className="text-xs font-body tracking-widest uppercase" style={{ color: "#AF8D2C" }}>
              Est. {SITE.founded} — Maltepe, İstanbul
            </span>
          </div>

          {/* Ana başlık */}
          <h1
            className="font-display font-bold text-white mb-4"
            style={{
              fontSize: "clamp(4rem, 12vw, 11rem)",
              lineHeight: 1,
              letterSpacing: "-0.02em",
            }}
          >
            Narçiçeği
          </h1>
          <h2
            className="font-display font-bold mb-14"
            style={{
              fontSize: "clamp(2rem, 6vw, 5.5rem)",
              lineHeight: 1,
              letterSpacing: "-0.01em",
              color: "#AF8D2C",
            }}
          >
            Villaları
          </h2>

          {/* Stat satırı + CTA */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            {/* Stats */}
            <div className="flex items-center gap-0">
              {STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  className="pr-8 lg:pr-12"
                  style={{ borderRight: i < STATS.length - 1 ? "1px solid rgba(255,255,255,0.15)" : "none", paddingLeft: i > 0 ? "2rem" : 0 }}
                >
                  <p
                    className="font-display font-bold text-white"
                    style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)", lineHeight: 1 }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-xs font-body tracking-widest uppercase mt-1" style={{ color: "rgba(255,255,255,0.5)" }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA butonları */}
            <div className="flex items-center gap-4">
              <Link
                href="/projeler"
                className="font-display font-semibold text-xs tracking-widest uppercase px-8 py-4 transition-colors"
              style={{ background: "#AF8D2C", color: "white" }}
              >
                Projelerimiz →
              </Link>
              <a href="#" className="hero-outline-btn-white">
                İletişim
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 right-10 flex flex-col items-center gap-2" style={{ opacity: 0.4 }}>
        <span className="text-white text-xs tracking-widest uppercase font-body" style={{ writingMode: "vertical-rl" }}>Keşfet</span>
        <style>{`
          @keyframes scrollLine {
            0% { transform: scaleY(0); transform-origin: top; }
            50% { transform: scaleY(1); transform-origin: top; }
            51% { transform-origin: bottom; }
            100% { transform: scaleY(0); transform-origin: bottom; }
          }
          .scroll-line { animation: scrollLine 1.5s ease-in-out infinite; }
          .hero-outline-btn-white {
            display: inline-flex; align-items: center; justify-content: center;
            font-family: 'Antonio', sans-serif; font-weight: 600;
            text-transform: uppercase; letter-spacing: 0.1em;
            padding: 1rem 2rem; font-size: 0.75rem;
            color: white; border: 1px solid rgba(255,255,255,0.4);
            background: transparent; text-decoration: none;
            transition: background 0.2s, color 0.2s;
          }
          .hero-outline-btn-white:hover { background: white; color: #1B2D4F; }
        `}</style>
        <span className="scroll-line block w-px h-16 bg-white" />
      </div>
    </section>
  );
}
