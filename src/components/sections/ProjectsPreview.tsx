import Link from "next/link";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { PROJECTS } from "@/lib/constants";

const categoryColors: Record<string, "gold" | "navy" | "outline"> = {
  yeni: "gold",
  devam: "navy",
  tamamlandi: "outline",
};

export default function ProjectsPreview() {
  const featured = PROJECTS.slice(0, 3);

  return (
    <section className="py-24 px-6 lg:px-12 border-b border-gray-mid">
      <div className="max-w-7xl mx-auto">

        <div className="flex items-end justify-between mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="block w-8 h-px bg-gold" />
              <span className="text-gold text-xs font-body tracking-widest uppercase">Projeler</span>
            </div>
            <h2
              className="font-display font-bold text-navy"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", letterSpacing: "-0.02em", lineHeight: 1 }}
            >
              Seçkin<br />Projelerimiz
            </h2>
          </div>
          <Link href="/projeler"
            className="hidden md:flex items-center gap-2 text-xs font-body tracking-widest uppercase text-gray-text hover:text-gold transition-colors group">
            Tüm Projeler
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-mid">
          {featured.map((project) => (
            <div key={project.id} className="bg-white group cursor-pointer">
              {/* Placeholder görsel */}
              <div className="h-64 bg-cream relative overflow-hidden flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #F5F2ED, #E8E4DF)" }}>
                <div className="text-center">
                  <p className="font-display font-bold text-navy/20 text-4xl">ETİ</p>
                  <p className="text-xs text-gray-text/50 font-body mt-1">Fotoğraf yakında</p>
                </div>
                {/* Gold alt çizgi hover */}
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </div>

              <div className="p-6">
                <Badge variant={categoryColors[project.category]} className="mb-3">
                  {project.categoryLabel}
                </Badge>
                <h3 className="font-display font-bold text-xl text-navy mb-2 group-hover:text-gold transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-body text-gray-text tracking-wide mb-3">{project.location}</p>
                <p className="text-sm font-body text-gray-text leading-relaxed">{project.description}</p>
                <p className="text-xs font-display font-semibold text-gold mt-4 tracking-widest uppercase">
                  {project.specs}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 md:hidden text-center">
          <Button href="/projeler" variant="outline">Tüm Projeleri Gör</Button>
        </div>
      </div>
    </section>
  );
}
