import { Minus, Plus, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { FREE_SHIPPING_THRESHOLD, WHATSAPP_NUMBER, money, moneyDetailed } from "../data/products";

export default function CartDrawer({ open, onClose, items, subtotal, onQty, onRemove }) {
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const itemCount = items.reduce((total, item) => total + item.qty, 0);

  const orderOnWhatsApp = () => {
    if (items.length === 0) return;
    const lines = items.map(
      (item) =>
        `• ${item.name} | ${item.color.name} / ${item.size} | ${item.qty} adet — ${money(
          item.price * item.qty
        )}`
    );
    const message = [
      "Merhaba Yağız Outdoor, sipariş vermek istiyorum:",
      "",
      ...lines,
      "",
      `Ara toplam: ${money(subtotal)}`,
    ].join("\n");
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50">
          <motion.button
            type="button"
            aria-label="Sepeti kapat"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 h-full w-full cursor-default bg-ink/35 backdrop-blur-[1px]"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Sepetiniz"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 34 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col border-l border-ink bg-cream"
          >
            <div className="flex items-center justify-between border-b border-ink px-5 py-5 md:px-6">
              <div className="flex items-baseline gap-2">
                <h2 className="font-display text-base font-extrabold uppercase tracking-[0.16em]">
                  Sepetiniz
                </h2>
                <span className="font-mono text-[10px] text-ink/50">({itemCount})</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Sepeti kapat"
                className="-mr-2 flex h-9 w-9 items-center justify-center transition-opacity hover:opacity-60"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="border-b border-ink/15 px-5 py-5 md:px-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/70">
                {remaining > 0
                  ? `Ücretsiz kargoya ${moneyDetailed(remaining)} kaldı`
                  : "Ücretsiz kargo kazanıldı"}
              </p>
              <div className="mt-3 h-[3px] w-full bg-ink/15">
                <motion.div
                  className="h-full bg-ink"
                  initial={false}
                  animate={{ width: `${progress}%` }}
                  transition={{ type: "spring", stiffness: 120, damping: 24 }}
                />
              </div>
              <div className="mt-2 flex justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-ink/40">
                <span>{money(0)}</span>
                <span>{money(FREE_SHIPPING_THRESHOLD)}</span>
              </div>
            </div>

            <div className="no-scrollbar flex-1 overflow-y-auto px-5 md:px-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <p className="font-display text-sm font-bold uppercase tracking-[0.16em]">
                    Sepetiniz boş
                  </p>
                  <p className="mt-2 max-w-[26ch] font-mono text-[11px] leading-relaxed text-ink/50">
                    Raf hâlâ dolu. Bir daha göz atın.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 border border-ink px-5 py-3 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors hover:bg-ink hover:text-cream"
                  >
                    Raf'a dön
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-ink/15">
                  {items.map((item) => (
                    <li key={item.key} className="flex gap-4 py-5">
                      <div className="flex h-[92px] w-[74px] shrink-0 items-center justify-center overflow-hidden border border-ink/20 bg-surface p-1">
                        <img
                          src={item.image}
                          alt={`${item.name} — ${item.color.name}`}
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="truncate font-display text-[11px] font-bold uppercase tracking-[0.06em]">
                              {item.name}
                            </p>
                            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/50">
                              {item.color.name} / {item.size}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemove(item.key)}
                            aria-label={`${item.name} ürününü kaldır`}
                            className="mt-0.5 text-ink/40 transition-colors hover:text-ink"
                          >
                            <X className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>
                        </div>

                        <div className="mt-auto flex items-end justify-between pt-4">
                          <div className="flex items-center border border-ink/30">
                            <button
                              type="button"
                              onClick={() => onQty(item.key, -1)}
                              aria-label="Adedi azalt"
                              className="flex h-7 w-7 items-center justify-center transition-colors hover:bg-ink hover:text-cream"
                            >
                              <Minus className="h-3 w-3" strokeWidth={1.5} />
                            </button>
                            <span className="w-8 text-center font-mono text-[11px] tabular-nums">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onQty(item.key, 1)}
                              aria-label="Adedi artır"
                              className="flex h-7 w-7 items-center justify-center transition-colors hover:bg-ink hover:text-cream"
                            >
                              <Plus className="h-3 w-3" strokeWidth={1.5} />
                            </button>
                          </div>
                          <span className="font-mono text-[11px]">
                            {moneyDetailed(item.price * item.qty)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-ink bg-cream px-5 pb-6 pt-5 md:px-6">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Ara toplam</span>
                <span className="font-mono text-sm">{moneyDetailed(subtotal)}</span>
              </div>
              <p className="mt-2 font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-ink/45">
                Vergiler ve gümrük ücretleri ödeme adımında hesaplanır. {money(FREE_SHIPPING_THRESHOLD)}{" "}
                üzeri siparişlerde kargo ücretsiz.
              </p>
              <button
                type="button"
                onClick={orderOnWhatsApp}
                disabled={items.length === 0}
                className="mt-5 flex w-full items-center justify-center border border-ink bg-ink px-4 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-cream transition-colors duration-200 hover:bg-transparent hover:text-ink disabled:cursor-not-allowed disabled:border-ink/25 disabled:bg-ink/25 disabled:text-cream/70 disabled:hover:bg-ink/25"
              >
                WhatsApp ile sipariş ver
              </button>
              <p className="mt-3 text-center font-mono text-[9px] uppercase tracking-[0.12em] text-ink/40">
                Sipariş özeti WhatsApp'ta hazır mesaj olarak açılır
              </p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
