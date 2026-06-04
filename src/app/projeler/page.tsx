"use client";

import { useState } from "react";
import Badge from "@/components/ui/Badge";
import CTABand from "@/components/sections/CTABand";
import { PROJECTS } from "@/lib/constants";

type Category = "hepsi" | "yeni" | "devam" | "tamamlandi";

const categories: { key: Category; label: string }[] = [
  { key: "hepsi", label: "Tümü" },
  { key: "yeni", label: "Yeni Projeler" },
  { key: "devam", label: "Devam Eden" },
  { key: "tamamlandi", label: "Tamamlandı" },
];

const categoryColors: Record<string, "gold" | "navy" | "outline"> = {
  yeni: "gold",
  devam: "navy",
  tamamlandi: "outline",
};

export default function ProjelerPage() {
  const [active, setActive] = useState<Category>("hepsi");

  const filtered = active === "hepsi" ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  return (
    <div className="pt-20">
      {/* Page Hero */}
      <div className="bg-cream border-b border-gray-mid px-6 lg:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <span className="block w-8 h-px bg-gold" />
            <span className="text-gold text-xs font-body tracking-widest uppercase">Projeler</span>
          </div>
          <h1
            className="font-display font-bold text-navy"
            style={{ fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: 0.95, letterSpacing: "-0.03em" }}
          >
            Projelerimiz
          </h1>
        </div>
      </div>

      {/* Filtreler */}
      <div className="border-b border-gray-mid">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center gap-0 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActive(cat.key)}
                className={`px-6 py-5 text-xs font-display font-semibold tracking-widest uppercase border-b-2 transition-colors whitespace-nowrap ${
                  active === cat.key
                    ? "border-gold text-gold"
                    : "border-transparent text-gray-text hover:text-navy"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Projeler Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-mid">
          {filtered.map((project) => (
            <div key={project.id} className="bg-white group">
              <div className="h-56 bg-cream relative overflow-hidden flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #F5F2ED, #E8E4DF)" }}>
                <div className="text-center">
                  <p className="font-display font-bold text-navy/20 text-5xl">ETİ</p>
                  <p className="text-xs text-gray-text/50 font-body mt-1">Fotoğraf yakında</p>
                </div>
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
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
      </div>

      <CTABand />
    </div>
  );
}
