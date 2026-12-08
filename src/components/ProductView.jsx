import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import Accordion from "./Accordion";
import SizeGuide from "./SizeGuide";
import { money, products, SIZES } from "../data/products";

export default function ProductView({ product, onBack, onAdd }) {
  const [size, setSize] = useState("M");
  const [colorIndex, setColorIndex] = useState(0);
  const [sections, setSections] = useState({ details: true, shipping: false });
  const [guideOpen, setGuideOpen] = useState(false);

  const color = product.colorways[colorIndex];
  const number = String(products.findIndex((p) => p.id === product.id) + 1).padStart(2, "0");

  const toggle = (key) => setSections((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="mx-auto max-w-[1560px] px-4 pb-20 pt-6 md:px-10 md:pt-10"
    >
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        {/* Ürün görseli */}
        <div className="relative flex min-h-[44vh] flex-col justify-center lg:min-h-[72vh]">
          <div className="flex flex-1 items-center justify-center">
            <motion.div
              layoutId={`garment-${product.id}`}
              transition={{ type: "spring", stiffness: 170, damping: 26 }}
              className="w-full max-w-[560px]"
            >
              <motion.img
                key={color.name}
                src={color.image}
                alt={`${product.name} — ${color.name}`}
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                draggable={false}
                className="h-auto w-full drop-shadow-[0_26px_28px_rgba(17,17,17,0.12)]"
              />
            </motion.div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-ink/15 pt-4 font-mono text-[9px] uppercase tracking-[0.16em] text-ink/60">
            <span>
              {number} / {String(products.length).padStart(2, "0")}
            </span>
            <span className="hidden sm:inline">Renk — {color.name}</span>
            <span>Elle, küçük serilerde üretildi</span>
          </div>
        </div>

        {/* Ürün kartı */}
        <motion.div
          initial={{ opacity: 0, x: 36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="border border-ink bg-surface"
        >
          <div className="flex items-center justify-between gap-3 border-b border-ink px-5 py-4 md:px-8">
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] md:text-[10px]">
              {product.category}
            </span>
            <button
              type="button"
              onClick={onBack}
              className="group flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] transition-opacity hover:opacity-60 md:text-[10px]"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                strokeWidth={1.5}
              />
              Raf'a dön
            </button>
          </div>

          <div className="px-5 py-6 md:px-8 md:py-8">
            <h1 className="max-w-[16ch] font-display text-[27px] font-extrabold uppercase leading-[0.94] tracking-[-0.02em] md:text-[42px]">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              <span className="font-mono text-sm">{money(product.price)}</span>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/50">
                Vergiler ödeme adımında
              </span>
            </div>

            <div className="mt-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Beden seç</span>
                <button
                  type="button"
                  onClick={() => setGuideOpen(true)}
                  className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/40 underline decoration-ink/30 underline-offset-4 transition-colors hover:text-ink"
                >
                  Beden rehberi
                </button>
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {SIZES.map((option) => {
                  const selected = option === size;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setSize(option)}
                      aria-pressed={selected}
                      className={`h-12 border font-mono text-[11px] tracking-[0.16em] transition-colors duration-200 ${
                        selected
                          ? "border-ink bg-ink text-cream"
                          : "border-ink/35 text-ink hover:border-ink"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Renk</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/50">
                  {color.name}
                </span>
              </div>
              <div className="mt-3 flex gap-2.5">
                {product.colorways.map((way, index) => {
                  const selected = index === colorIndex;
                  return (
                    <button
                      key={way.name}
                      type="button"
                      onClick={() => setColorIndex(index)}
                      aria-label={way.name}
                      aria-pressed={selected}
                      className={`relative h-9 w-9 border transition-transform duration-200 hover:scale-[1.06] ${
                        selected ? "border-ink" : "border-ink/25"
                      }`}
                      style={{ backgroundColor: way.hex }}
                    >
                      {selected && (
                        <span className="pointer-events-none absolute -inset-[4px] border border-ink" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onAdd(product, size, color)}
              className="mt-8 flex h-14 w-full items-center justify-center gap-2 border border-ink bg-ink font-mono text-[11px] uppercase tracking-[0.18em] text-cream transition-colors duration-200 hover:bg-transparent hover:text-ink"
            >
              Sepete ekle — {money(product.price)}
            </button>

            <div className="mt-8 border-t border-ink/20">
              <Accordion
                title="Detaylar & kalıp"
                open={sections.details}
                onToggle={() => toggle("details")}
              >
                {product.details}
              </Accordion>
              <Accordion
                title="Kargo & iade"
                open={sections.shipping}
                onToggle={() => toggle("shipping")}
              >
                {product.shipping}
              </Accordion>
            </div>
          </div>
        </motion.div>
      </div>

      <SizeGuide open={guideOpen} onClose={() => setGuideOpen(false)} active={size} />
    </motion.section>
  );
}
