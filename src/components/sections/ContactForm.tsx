"use client";

import { useState } from "react";
import { SITE } from "@/lib/constants";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch("https://formspree.io/f/xwvzkjpd", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) { setStatus("success"); form.reset(); }
      else setStatus("error");
    } catch { setStatus("error"); }
  }

  const inputClass = "w-full bg-cream border border-gray-mid text-navy font-body px-4 py-3 focus:outline-none focus:border-gold transition-colors text-sm";
  const labelClass = "block text-xs font-body tracking-widest uppercase text-gray-text mb-2";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-7xl mx-auto px-6 lg:px-12 py-24">

      {/* Sol — bilgiler */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <span className="block w-8 h-px bg-gold" />
          <span className="text-gold text-xs font-body tracking-widest uppercase">İletişim</span>
        </div>
        <h2
          className="font-display font-bold text-navy mb-8"
          style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.02em", lineHeight: 1.1 }}
        >
          Bizimle<br />
          <span style={{ color: "#AF8D2C" }}>iletişime geçin.</span>
        </h2>

        <div className="flex flex-col gap-6 text-sm font-body text-gray-text">
          <div className="border-b border-gray-mid pb-6">
            <p className="text-xs tracking-widest uppercase text-navy mb-2 font-display font-semibold">Adres</p>
            <p>{SITE.address}</p>
            <p>{SITE.city}</p>
          </div>
          <div className="border-b border-gray-mid pb-6">
            <p className="text-xs tracking-widest uppercase text-navy mb-2 font-display font-semibold">Telefon</p>
            <a href={`tel:${SITE.phone}`} className="hover:text-gold transition-colors block">{SITE.phone}</a>
            <a href={`tel:${SITE.mobile}`} className="hover:text-gold transition-colors block">{SITE.mobile}</a>
          </div>
          <div>
            <p className="text-xs tracking-widest uppercase text-navy mb-2 font-display font-semibold">E-posta</p>
            <a href={`mailto:${SITE.email}`} className="hover:text-gold transition-colors">{SITE.email}</a>
          </div>
        </div>
      </div>

      {/* Sağ — form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Ad Soyad *</label>
            <input name="name" required className={inputClass} placeholder="Adınız Soyadınız" />
          </div>
          <div>
            <label className={labelClass}>Telefon *</label>
            <input name="phone" required className={inputClass} placeholder="0532 000 00 00" />
          </div>
        </div>
        <div>
          <label className={labelClass}>E-posta</label>
          <input name="email" type="email" className={inputClass} placeholder="ornek@mail.com" />
        </div>
        <div>
          <label className={labelClass}>Konu</label>
          <select name="subject" className={inputClass}>
            <option value="">Seçiniz...</option>
            <option>Proje Bilgisi</option>
            <option>Yatırım Danışmanlığı</option>
            <option>Satış & Pazarlama</option>
            <option>Diğer</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Mesajınız</label>
          <textarea name="message" rows={5} className={`${inputClass} resize-none`}
            placeholder="Mesajınızı buraya yazın..." />
        </div>
        <button
          type="submit"
          disabled={status === "sending"}
          className="font-display font-semibold text-xs tracking-widest uppercase px-8 py-4 bg-navy text-white hover:bg-gold transition-colors disabled:opacity-50 mt-2"
        >
          {status === "sending" ? "Gönderiliyor..." : "Gönder →"}
        </button>
        {status === "success" && (
          <p className="text-gold text-sm font-body text-center">Mesajınız alındı. En kısa sürede dönüş yapacağız.</p>
        )}
        {status === "error" && (
          <p className="text-red-500 text-sm font-body text-center">Bir hata oluştu. Lütfen bizi arayın: {SITE.phone}</p>
        )}
      </form>
    </div>
  );
}
