import ContactForm from "@/components/sections/ContactForm";

export default function IletisimPage() {
  return (
    <div className="pt-20">
      <div className="bg-cream border-b border-gray-mid px-6 lg:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <span className="block w-8 h-px bg-gold" />
            <span className="text-gold text-xs font-body tracking-widest uppercase">İletişim</span>
          </div>
          <h1
            className="font-display font-bold text-navy"
            style={{ fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: 0.95, letterSpacing: "-0.03em" }}
          >
            Bize Ulaşın
          </h1>
        </div>
      </div>
      <ContactForm />
    </div>
  );
}
