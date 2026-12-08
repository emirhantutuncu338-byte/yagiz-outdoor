import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";

export default function Accordion({ title, open, onToggle, children }) {
  return (
    <div className="border-b border-ink/20">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-5 text-left"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.22em]">{title}</span>
        {open ? (
          <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
        ) : (
          <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
        )}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 pr-4 font-mono text-[11px] leading-relaxed text-ink/65">
              {children}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
