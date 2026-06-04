import Button from "@/components/ui/Button";
import { SITE } from "@/lib/constants";

export default function CTABand() {
  return (
    <section className="bg-navy py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="block w-8 h-px bg-gold" />
            <span className="text-gold text-xs font-body tracking-widest uppercase">İletişim</span>
          </div>
          <h2
            className="font-display font-bold text-white"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: 1, letterSpacing: "-0.02em" }}
          >
            Hayalinizdeki evi<br />
            <span style={{ color: "#AF8D2C" }}>birlikte inşa edelim.</span>
          </h2>
        </div>
        <div className="flex flex-col items-start md:items-end gap-4 flex-shrink-0">
          <p className="text-white/50 text-sm font-body max-w-xs md:text-right">
            Ücretsiz danışmanlık için bizi arayın veya form doldurun.
          </p>
          <div className="flex gap-3">
            <a
              href={`tel:${SITE.phone}`}
              className="inline-block font-display font-semibold text-xs tracking-widest uppercase px-6 py-3 border border-white/20 text-white hover:border-gold hover:text-gold transition-colors"
            >
              {SITE.phone}
            </a>
            <Button href="/iletisim" size="sm">
              Form Doldur
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
