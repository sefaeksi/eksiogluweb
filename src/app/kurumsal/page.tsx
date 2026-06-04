import { SITE, STATS, MISSION_ITEMS } from "@/lib/constants";
import Button from "@/components/ui/Button";
import CTABand from "@/components/sections/CTABand";

export default function KurumsalPage() {
  return (
    <div className="pt-20">
      {/* Page Hero */}
      <div className="bg-cream border-b border-gray-mid px-6 lg:px-12 py-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-gold" />
              <span className="text-gold text-xs font-body tracking-widest uppercase">Kurumsal</span>
            </div>
            <h1
              className="font-display font-bold text-navy"
              style={{ fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: 0.95, letterSpacing: "-0.03em" }}
            >
              Hakkımızda
            </h1>
          </div>
          <p className="text-gray-text font-body max-w-sm leading-relaxed">
            {SITE.description}
          </p>
        </div>
      </div>

      {/* Hakkımızda */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-center border-b border-gray-mid">
        <div>
          <h2 className="font-display font-bold text-3xl text-navy mb-6" style={{ letterSpacing: "-0.02em" }}>
            30 Yıllık<br />
            <span style={{ color: "#AF8D2C" }}>Güvenilir İnşaat</span>
          </h2>
          <p className="text-gray-text font-body leading-relaxed mb-4">
            EKŞİOĞLU TEKNİK İNŞAAT, 1995 yılından itibaren Türk inşaat sektöründe öncü bir kuruluş olarak yerini almış ve günümüzde ülkemizin önde gelen inşaat firmalarından biri olarak misyonunu sürdürmektedir.
          </p>
          <p className="text-gray-text font-body leading-relaxed">
            EKŞİOĞLU olarak 1995 yılından bu yana yüzlerce konut inşa ettik. Farklı yaşam tarzlarına ve farklı bütçelere göre konutlar tasarladık. Tüm projelerimizde "olmazsa olmaz" dediğimiz EKŞİOĞLU kalitesi ve standartlarına yakışan özellikleri her zaman taşıdık.
          </p>
        </div>

        {/* İstatistikler */}
        <div className="grid grid-cols-2 gap-px bg-gray-mid">
          {STATS.map((stat) => (
            <div key={stat.label} className="bg-white p-8 text-center">
              <p className="font-display font-bold text-navy mb-1"
                style={{ fontSize: "clamp(2rem, 3vw, 3rem)", lineHeight: 1 }}>
                {stat.value}
              </p>
              <p className="text-xs font-body tracking-widest uppercase text-gray-text">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Misyon */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24 border-b border-gray-mid">
        <div className="flex items-center gap-3 mb-10">
          <span className="block w-8 h-px bg-gold" />
          <span className="text-gold text-xs font-body tracking-widest uppercase">Misyonumuz</span>
        </div>
        <div className="flex flex-col gap-4 max-w-2xl">
          {MISSION_ITEMS.map((item, i) => (
            <div key={i} className="flex items-start gap-4 p-6 bg-cream border-l-2 border-gold">
              <span className="text-gold font-display font-bold text-lg flex-shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-base font-body font-semibold text-navy leading-relaxed">{item}</p>
            </div>
          ))}
        </div>
      </div>

      <CTABand />
    </div>
  );
}
