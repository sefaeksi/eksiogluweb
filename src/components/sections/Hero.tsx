import Button from "@/components/ui/Button";
import { SITE } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-end pt-20 overflow-hidden">

      {/* Arka plan placeholder — gerçek fotoğraf sonra eklenecek */}
      <div className="absolute inset-0 bg-navy">
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, #1B2D4F 0%, #0F1E35 50%, #1B2D4F 100%)" }} />
        {/* Desen */}
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: "repeating-linear-gradient(45deg, #AF8D2C 0, #AF8D2C 1px, transparent 0, transparent 50%)", backgroundSize: "20px 20px" }} />
      </div>

      {/* Gold alt çizgi */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pb-24 w-full">
        <div className="max-w-3xl">
          {/* Etiket */}
          <div className="flex items-center gap-3 mb-8">
            <span className="block w-8 h-px bg-gold" />
            <span className="text-gold text-xs font-body tracking-widest uppercase">
              Est. {SITE.founded} — Maltepe, İstanbul
            </span>
          </div>

          {/* Başlık */}
          <h1
            className="font-display font-bold text-white mb-8"
            style={{ fontSize: "clamp(3rem, 8vw, 7rem)", lineHeight: 1.1, letterSpacing: "-0.02em" }}
          >
            Ekşioğlu<br />
            <span style={{ color: "#AF8D2C" }}>Teknik</span><br />
            İnşaat
          </h1>

          <p className="text-white/60 font-body text-lg max-w-lg leading-relaxed mb-10">
            {SITE.tagline}. 30 yılı aşkın deneyimimizle İstanbul'da güvenilir konut projeleri inşa ediyoruz.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button href="/projeler" size="lg">
              Projelerimiz
            </Button>
            <a href="/iletisim" className="hero-outline-btn">
              İletişime Geç
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-12 flex flex-col items-center gap-2 opacity-30">
        <span className="text-white text-xs tracking-widest uppercase font-body">Keşfet</span>
        <style>{`
          @keyframes scrollLine {
            0% { transform: scaleY(0); transform-origin: top; }
            50% { transform: scaleY(1); transform-origin: top; }
            51% { transform-origin: bottom; }
            100% { transform: scaleY(0); transform-origin: bottom; }
          }
          .scroll-line { animation: scrollLine 1.5s ease-in-out infinite; }
          .hero-outline-btn {
            display: inline-flex; align-items: center; justify-content: center;
            font-family: 'Antonio', sans-serif; font-weight: 600;
            text-transform: uppercase; letter-spacing: 0.1em;
            padding: 1rem 2.5rem; font-size: 1rem;
            color: white; border: 1px solid rgba(255,255,255,0.4);
            background: transparent; text-decoration: none;
            transition: background 0.2s, color 0.2s;
          }
          .hero-outline-btn:hover {
            background: white; color: #1B2D4F;
          }
        `}</style>
        <span className="scroll-line block w-px h-16 bg-white" />
      </div>
    </section>
  );
}
