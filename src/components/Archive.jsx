import { motion } from "framer-motion";
import { money, products } from "../data/products";

export default function Archive({ onOpen }) {
  return (
    <section id="arsiv" className="relative z-10 scroll-mt-28 border-t border-ink/15">
      <div className="flex items-center justify-between border-b border-ink/15 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70 md:px-8">
        <span>Arşiv</span>
        <span className="hidden sm:block">Bu sezon üretilen her parça</span>
        <span className="tabular-nums">
          {String(products.length).padStart(2, "0")} parça
        </span>
      </div>

      <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-px bg-ink/15 md:grid-cols-4">
        {products.map((product, index) => (
          <motion.button
            key={product.id}
            type="button"
            onClick={() => onOpen(product.id)}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: (index % 4) * 0.05 }}
            className="group relative flex flex-col bg-cream p-3 text-left transition-colors duration-300 hover:bg-surface md:p-5"
          >
            <div className="flex items-start justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-ink/45">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span className="max-w-[9ch] text-right leading-tight">
                {product.colorways[0].name}
              </span>
            </div>

            <div className="flex flex-1 items-center py-3">
              <img
                src={product.colorways[0].image}
                alt={product.name}
                loading="lazy"
                draggable={false}
                className="w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </div>

            <div className="border-t border-ink/15 pt-3">
              <p className="font-display text-[11px] font-extrabold uppercase leading-tight tracking-[0.02em] md:text-[13px]">
                {product.name}
              </p>
              <div className="mt-1.5 flex items-baseline justify-between">
                <span className="font-mono text-[10px] text-ink/60">{money(product.price)}</span>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40 transition-colors group-hover:text-ink">
                  İncele →
                </span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
