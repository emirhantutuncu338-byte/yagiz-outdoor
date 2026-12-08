import { useEffect, useState } from "react";
import { LayoutGroup } from "framer-motion";
import Header from "./components/Header";
import Rack from "./components/Rack";
import ProductView from "./components/ProductView";
import CartDrawer from "./components/CartDrawer";
import RiderBackdrop from "./components/RiderBackdrop";
import Archive from "./components/Archive";
import About from "./components/About";
import { products } from "./data/products";

export default function App() {
  const [view, setView] = useState("rack");
  const [activeIndex, setActiveIndex] = useState(2);
  const [detailId, setDetailId] = useState(products[2].id);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const detailProduct = products.find((product) => product.id === detailId) ?? products[0];
  const cartCount = cart.reduce((total, item) => total + item.qty, 0);
  const subtotal = cart.reduce((total, item) => total + item.price * item.qty, 0);

  useEffect(() => {
    if (!cartOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [cartOpen]);

  useEffect(() => {
    if (!cartOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setCartOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cartOpen]);

  const openProduct = (id) => {
    setDetailId(id);
    setView("product");
    window.scrollTo(0, 0);
  };

  const backToRack = () => {
    setView("rack");
    window.scrollTo(0, 0);
  };

  const addToCart = (product, size, color) => {
    const key = `${product.id}-${size}-${color.name}`;
    setCart((previous) => {
      const existing = previous.find((item) => item.key === key);
      if (existing) {
        return previous.map((item) =>
          item.key === key ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...previous,
        {
          key,
          productId: product.id,
          name: product.name,
          price: product.price,
          image: color.image,
          size,
          color,
          qty: 1,
        },
      ];
    });
    setCartOpen(true);
  };

  const updateQty = (key, delta) => {
    setCart((previous) =>
      previous.map((item) =>
        item.key === key ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  };

  const removeItem = (key) => {
    setCart((previous) => previous.filter((item) => item.key !== key));
  };

  return (
    <LayoutGroup>
      <div className="flex min-h-screen flex-col bg-cream text-ink">
        <RiderBackdrop />

        <Header cartCount={cartCount} onCart={() => setCartOpen(true)} onLogo={backToRack} />

        <main className="relative z-10 flex flex-1 flex-col">
          {view === "rack" ? (
            <>
              <div id="magaza" className="scroll-mt-24">
                <Rack active={activeIndex} onActive={setActiveIndex} onOpen={openProduct} />
              </div>
              <Archive onOpen={openProduct} />
              <About />
            </>
          ) : (
            <ProductView
              key={detailProduct.id}
              product={detailProduct}
              onBack={backToRack}
              onAdd={addToCart}
            />
          )}
        </main>

        <footer className="relative z-10 mt-auto border-t border-ink/15">
          <div className="hidden items-center justify-between px-8 py-4 font-mono text-[9px] uppercase tracking-[0.18em] text-ink/45 md:flex">
            <span>© 2026 Yağız Outdoor</span>
            <span>Türkiye'nin her yerine kargo · 10.00–21.30</span>
            <a
              href="https://www.instagram.com/yagizoutdoor"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-ink"
            >
              @yagizoutdoor
            </a>
          </div>
          <div className="flex flex-col items-center gap-1.5 px-4 py-4 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/45 md:hidden">
            <span>© 2026 Yağız Outdoor</span>
            <span>Türkiye'nin her yerine kargo · 10.00–21.30</span>
            <a
              href="https://www.instagram.com/yagizoutdoor"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-ink"
            >
              @yagizoutdoor
            </a>
          </div>
        </footer>

        <CartDrawer
          open={cartOpen}
          onClose={() => setCartOpen(false)}
          items={cart}
          subtotal={subtotal}
          onQty={updateQty}
          onRemove={removeItem}
        />
      </div>
    </LayoutGroup>
  );
}
