import Logo from "./Logo";
import MusicToggle from "./MusicToggle";

export default function Header({ cartCount, onCart, onLogo }) {
  const linkClass =
    "font-mono text-[10px] uppercase tracking-[0.18em] text-ink/80 transition-colors hover:text-ink";

  return (
    <header className="sticky top-0 z-40 border-b border-ink bg-cream/95 backdrop-blur-md">
      <div className="mx-auto grid h-16 max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-4 md:px-8">
        <nav className="hidden items-center gap-7 md:flex">
          <a href="#magaza" className={linkClass}>
            Mağaza
          </a>
          <a href="#arsiv" className={linkClass}>
            Arşiv
          </a>
          <a href="#hakkimizda" className={linkClass}>
            Hakkımızda
          </a>
        </nav>

        <button
          type="button"
          onClick={onLogo}
          aria-label="Yağız Outdoor ana sayfa"
          className="col-start-2 flex items-center justify-self-center"
        >
          <span className="flex md:hidden">
            <Logo size="sm" />
          </span>
          <span className="hidden md:flex">
            <Logo size="md" />
          </span>
        </button>

        <div className="col-start-3 flex items-center justify-end gap-4 md:gap-6">
          <MusicToggle />
          <button type="button" className={`hidden md:block ${linkClass}`}>
            Ara
          </button>
          <button type="button" className={`hidden md:block ${linkClass}`}>
            Hesap
          </button>
          <button
            type="button"
            onClick={onCart}
            className={linkClass}
            aria-label={`Sepeti aç, ${cartCount} ürün`}
          >
            Sepet ({cartCount})
          </button>
        </div>
      </div>

      {/* Mobil kompakt menü */}
      <div className="flex h-9 items-center justify-between border-t border-ink/15 px-4 md:hidden">
        <div className="flex items-center gap-3.5">
          <a href="#magaza" className="font-mono text-[9px] uppercase tracking-[0.14em]">
            Mağaza
          </a>
          <a href="#arsiv" className="font-mono text-[9px] uppercase tracking-[0.14em]">
            Arşiv
          </a>
          <a href="#hakkimizda" className="font-mono text-[9px] uppercase tracking-[0.14em]">
            Hakkımızda
          </a>
        </div>
        <div className="flex items-center gap-3.5">
          <button type="button" className="font-mono text-[9px] uppercase tracking-[0.14em]">
            Ara
          </button>
          <button type="button" className="font-mono text-[9px] uppercase tracking-[0.14em]">
            Hesap
          </button>
        </div>
      </div>
    </header>
  );
}
