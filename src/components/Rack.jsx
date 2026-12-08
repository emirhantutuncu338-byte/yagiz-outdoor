import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { money, products } from "../data/products";

export default function Rack({ active, onActive, onOpen }) {
  const stageRef = useRef(null);
  const [width, setWidth] = useState(1200);
  const count = products.length;

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const next = entries[0]?.contentRect.width;
      if (next) setWidth(next);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const itemW = Math.min(344, Math.max(176, width * 0.238));
  const spacing = itemW * 0.9;
  const itemH = itemW * 1.4;
  const stageH = itemH * 1.15 + 96;
  const activeProduct = products[active];

  const wireY = (x) => {
    const t = (x + width / 2) / width;
    return 50 - 80 * t * (1 - t);
  };

  const go = (dir) => onActive((active + dir + count) % count);

  const offsets = products.map((_, i) => {
    let d = i - active;
    if (d > count / 2) d -= count;
    if (d < -count / 2) d += count;
    return d;
  });

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45 }}
      className="relative"
    >
      <div className="flex items-center justify-between border-b border-ink/15 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70 md:px-8">
        <span>Rüzgar & Soğuk Koruma</span>
        <span className="hidden sm:block">Kaydırarak gezin</span>
        <span className="tabular-nums">
          {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
      </div>

      <div
        ref={stageRef}
        className="relative w-full touch-pan-y select-none overflow-hidden px-2"
        style={{ height: stageH }}
      >
        {/* The wire */}
        <svg
          className="pointer-events-none absolute inset-x-0 top-0 z-0"
          width="100%"
          height="70"
          viewBox={`0 0 ${Math.max(width, 1)} 70`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d={`M0 50 Q ${width / 2} 10 ${width} 50`}
            stroke="#111111"
            strokeWidth="1.1"
            fill="none"
          />
          <path
            d={`M0 52 Q ${width / 2} 12 ${width} 52`}
            stroke="#111111"
            strokeOpacity="0.12"
            strokeWidth="1"
            fill="none"
          />
        </svg>

        <motion.div
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.14}
          onDragEnd={(_, info) => {
            if (info.offset.x < -46 || info.velocity.x < -420) go(1);
            else if (info.offset.x > 46 || info.velocity.x > 420) go(-1);
          }}
        >
          {products.map((product, i) => {
            const offset = offsets[i];
            const x = offset * spacing;
            const isActive = offset === 0;
            const scale = isActive ? 1.12 : Math.abs(offset) === 1 ? 0.86 : 0.74;
            const opacity = isActive ? 1 : Math.abs(offset) === 1 ? 1 : 0.5;

            return (
              <motion.div
                key={product.id}
                className="absolute left-1/2 top-0"
                style={{
                  width: itemW,
                  zIndex: 20 - Math.abs(offset),
                  transformOrigin: "50% 0%",
                }}
                initial={false}
                animate={{
                  x: x - itemW / 2,
                  y: wireY(x) - 10,
                  scale,
                  opacity,
                  rotate: offset * 1.4,
                }}
                transition={{
                  type: "spring",
                  stiffness: 190,
                  damping: 26,
                  mass: 0.9,
                  opacity: { duration: 0.25 },
                }}
                onTap={() => (isActive ? onOpen(product.id) : onActive(i))}
                role="button"
                tabIndex={0}
                aria-label={`${product.name}, ${money(product.price)}`}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    if (isActive) onOpen(product.id);
                    else onActive(i);
                  }
                }}
              >
                <motion.div
                  layoutId={`garment-${product.id}`}
                  className="relative z-0 w-full"
                  style={{ height: itemH }}
                  transition={{ type: "spring", stiffness: 180, damping: 28 }}
                >
                  <img
                    src={product.colorways[0].image}
                    alt={`${product.name} in ${product.colorways[0].name}`}
                    draggable={false}
                    className="h-full w-full object-contain object-top drop-shadow-[0_16px_18px_rgba(17,17,17,0.12)]"
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Circular controls */}
        <div className="pointer-events-none absolute inset-x-0 top-[42%] z-30 flex -translate-y-1/2 items-center justify-between px-2 md:px-6">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Önceki ürün"
            className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-ink bg-cream/70 backdrop-blur-sm transition-colors duration-200 hover:bg-ink hover:text-cream"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Sonraki ürün"
            className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-ink bg-cream/70 backdrop-blur-sm transition-colors duration-200 hover:bg-ink hover:text-cream"
          >
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Active caption */}
      <div className="relative z-20 mx-auto w-full max-w-[520px] px-6 pb-10 text-center md:pb-14">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeProduct.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink/60">
              {activeProduct.category}
            </p>
            <div className="mt-2 flex items-baseline justify-center gap-3">
              <h2 className="font-display text-lg font-extrabold uppercase tracking-[-0.01em] md:text-xl">
                {activeProduct.name}
              </h2>
              <span className="font-mono text-xs text-ink/70">{money(activeProduct.price)}</span>
            </div>
            <button
              type="button"
              onClick={() => onOpen(activeProduct.id)}
              className="mt-5 h-12 w-full max-w-[240px] border border-ink bg-ink font-mono text-[11px] uppercase tracking-[0.22em] text-cream transition-colors duration-200 hover:bg-transparent hover:text-ink"
            >
              Ürünü Gör
            </button>
          </motion.div>
        </AnimatePresence>

        <div className="mt-7 flex items-center justify-center gap-1.5" aria-hidden="true">
          {products.map((product, i) => (
            <span
              key={product.id}
              className={`h-[2px] transition-all duration-300 ${
                i === active ? "w-6 bg-ink" : "w-2.5 bg-ink/25"
              }`}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
