const SIZES = {
  sm: {
    brand: "text-[16px]",
    sub: "text-[7px] tracking-[0.42em] pl-[0.42em]",
  },
  md: {
    brand: "text-[21px] sm:text-[24px]",
    sub: "text-[8px] sm:text-[9px] tracking-[0.5em] pl-[0.5em]",
  },
};

/**
 * Yağız Outdoor tabelasının tipografik karşılığı:
 * üstte kalın "YAĞIZ", altında ince ve geniş aralıklı amber "OUTDOOR".
 */
export default function Logo({ size = "md", className = "" }) {
  const s = SIZES[size] ?? SIZES.md;

  return (
    <span className={`inline-flex flex-col items-center leading-none ${className}`}>
      <span
        className={`font-display font-black uppercase leading-[0.82] tracking-[-0.02em] text-ink ${s.brand}`}
      >
        Yağız
      </span>
      <span
        className={`mt-[3px] font-display font-semibold uppercase leading-none text-[#B8791A] ${s.sub}`}
      >
        Outdoor
      </span>
    </span>
  );
}
