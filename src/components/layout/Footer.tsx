import Link from "next/link";
import Image from "next/image";
import { NAV_LINKS, SITE } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Logo & Tagline */}
          <div>
            <Image src="/logo-white.png" alt="Ekşioğlu Teknik İnşaat" width={160} height={50} className="h-10 w-auto object-contain brightness-0 invert mb-4" />
            <p className="text-sm font-body text-white/60 leading-relaxed mt-4">
              {SITE.tagline}
            </p>
            <p className="text-xs font-body text-white/40 mt-2">
              Est. {SITE.founded}
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-semibold text-xs tracking-widest uppercase text-gold mb-6">Sayfalar</h4>
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <Link key={link.href} href={link.href}
                  className="text-sm font-body text-white/60 hover:text-gold transition-colors">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-xs tracking-widest uppercase text-gold mb-6">İletişim</h4>
            <div className="flex flex-col gap-3 text-sm font-body text-white/60">
              <p>{SITE.address}</p>
              <p>{SITE.city}</p>
              <a href={`tel:${SITE.phone}`} className="hover:text-gold transition-colors">{SITE.phone}</a>
              <a href={`mailto:${SITE.email}`} className="hover:text-gold transition-colors">{SITE.email}</a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs font-body text-white/40">
            © {new Date().getFullYear()} Ekşioğlu Teknik İnşaat. Tüm hakları saklıdır.
          </p>
          <p className="text-xs font-body text-white/30">
            Tasarım & Geliştirme: <span className="text-gold/60">Zest Digital</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
