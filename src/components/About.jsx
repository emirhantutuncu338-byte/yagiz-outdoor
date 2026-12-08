import { motion } from "framer-motion";
import { WHATSAPP_NUMBER } from "../data/products";

const FACTS = [
  { label: "Üretim", value: "Küçük seri" },
  { label: "Kargo", value: "1–2 gün" },
  { label: "İade", value: "30 gün" },
  { label: "Destek", value: "WhatsApp" },
];

export default function About() {
  return (
    <section id="hakkimizda" className="relative z-10 scroll-mt-28 border-t border-ink/15">
      <div className="flex items-center justify-between border-b border-ink/15 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70 md:px-8">
        <span>Hakkımızda</span>
        <span className="tabular-nums">Est. 2026 · Türkiye</span>
      </div>

      <div className="mx-auto grid max-w-[1600px] gap-10 px-4 py-12 md:grid-cols-[1.1fr_1fr] md:gap-16 md:px-8 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="max-w-[18ch] font-display text-[30px] font-extrabold uppercase leading-[0.94] tracking-[-0.02em] md:text-[52px]">
            Rüzgârı değil, yolu düşünün.
          </h2>
          <p className="mt-6 max-w-[52ch] font-mono text-[11px] leading-[1.9] text-ink/65 md:text-xs md:leading-[2]">
            Yağız Outdoor, motosiklet üstünde ve patikada geçen günler için
            tasarlanan küçük bir teknik giyim atölyesidir. Her parça az sayıda
            üretilir; kumaş seçimi rüzgâr kesme, nefes alabilirlik ve hareket
            serbestliği üzerine yapılır. Süs yok, gereksiz dikiş yok.
          </p>
          <p className="mt-4 max-w-[52ch] font-mono text-[11px] leading-[1.9] text-ink/65 md:text-xs md:leading-[2]">
            Siparişler doğrudan bize ulaşır. Bir beden sorunuz varsa, kargoya
            vermeden önce ölçüleri birlikte kontrol ederiz.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="border border-ink bg-surface"
        >
          <div className="grid grid-cols-2 gap-px bg-ink/15">
            {FACTS.map((fact) => (
              <div key={fact.label} className="bg-surface px-5 py-6 md:px-6 md:py-8">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/45">
                  {fact.label}
                </p>
                <p className="mt-2 font-display text-base font-extrabold uppercase tracking-[-0.01em] md:text-lg">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-ink px-5 py-6 md:px-6 md:py-7">
            <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-ink/60">
              Beden, renk veya stok sorusu — yazın, aynı gün dönüyoruz.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex h-12 w-full items-center justify-center border border-ink bg-ink font-mono text-[10px] uppercase tracking-[0.18em] text-cream transition-colors duration-200 hover:bg-transparent hover:text-ink"
            >
              WhatsApp'tan yaz
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
