import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const ROWS = [
  { size: "S", chest: "92–96", waist: "78–82", height: "165–172" },
  { size: "M", chest: "97–102", waist: "83–88", height: "172–178" },
  { size: "L", chest: "103–108", waist: "89–94", height: "178–184" },
  { size: "XL", chest: "109–115", waist: "95–101", height: "184–190" },
];

export default function SizeGuide({ open, onClose, active }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center md:items-center">
          <motion.button
            type="button"
            aria-label="Beden rehberini kapat"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 h-full w-full cursor-default bg-ink/40 backdrop-blur-[1px]"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Beden rehberi"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[560px] border border-ink bg-cream"
          >
            <div className="flex items-center justify-between border-b border-ink px-5 py-4 md:px-6">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink/50">
                  Beden rehberi
                </p>
                <h2 className="mt-1 font-display text-base font-extrabold uppercase tracking-[0.04em]">
                  Ölçüler
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Kapat"
                className="-mr-2 flex h-9 w-9 items-center justify-center transition-opacity hover:opacity-60"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="px-5 py-5 md:px-6 md:py-6">
              <table className="w-full border-collapse font-mono text-[10px] md:text-[11px]">
                <thead>
                  <tr className="border-b border-ink/25 text-left uppercase tracking-[0.14em] text-ink/45">
                    <th className="pb-2 pr-2 font-normal">Beden</th>
                    <th className="pb-2 pr-2 font-normal">Göğüs (cm)</th>
                    <th className="pb-2 pr-2 font-normal">Bel (cm)</th>
                    <th className="pb-2 font-normal">Boy (cm)</th>
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((row) => {
                    const selected = row.size === active;
                    return (
                      <tr
                        key={row.size}
                        className={`border-b border-ink/10 tabular-nums ${
                          selected ? "bg-ink text-cream" : ""
                        }`}
                      >
                        <td className="py-2.5 pr-2 font-semibold">{row.size}</td>
                        <td className="py-2.5 pr-2">{row.chest}</td>
                        <td className="py-2.5 pr-2">{row.waist}</td>
                        <td className="py-2.5">{row.height}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              <p className="mt-4 font-mono text-[9px] uppercase leading-[1.9] tracking-[0.1em] text-ink/50">
                Yelekler göğüs ölçüsüne göre, pantolonlar bel ölçüsüne göre
                seçilmelidir. İki beden arasında kaldıysanız büyük olanı öneririz.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 h-12 w-full border border-ink bg-ink font-mono text-[10px] uppercase tracking-[0.18em] text-cream transition-colors duration-200 hover:bg-transparent hover:text-ink"
              >
                Anladım
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
