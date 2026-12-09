import { useEffect, useState } from 'react';
import { ArticleModal } from './components/ArticleModal';
import { CartDrawer } from './components/CartDrawer';
import { ConsultationSection } from './components/ConsultationSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { JournalSection } from './components/JournalSection';
import { ProductCatalogSection } from './components/ProductCatalogSection';
import { ProductConfigModal } from './components/ProductConfigModal';
import { ShowcaseAndGuaranteeSection } from './components/ShowcaseAndGuaranteeSection';
import { TeaPairingSection } from './components/TeaPairingSection';
import { CERAMIC_PRODUCTS } from './data/catalog';
import type {
  CartItem,
  CeramicCategory,
  CeramicProduct,
  CeramicSortBy,
  JournalArticle,
} from './types/store';
import { calculateCartTotals, calculateCeramicPrice } from './utils/storeLogic';

const CART_STORAGE_KEY = 'tinhlac_tea_cart_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [cartOpen, setCartOpen] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState<CeramicCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<CeramicSortBy>('featured');

  const [activeProduct, setActiveProduct] = useState<CeramicProduct | null>(null);
  const [activeArticle, setActiveArticle] = useState<JournalArticle | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues in restricted iframes
    }
  }, [cart]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const cartTotals = calculateCartTotals(cart);

  const handleAddToCart = ({
    product,
    capacityId,
    glazeId,
    quantity,
  }: {
    product: CeramicProduct;
    capacityId: string;
    glazeId: string;
    quantity: number;
  }) => {
    const capacity =
      product.capacities.find((c) => c.id === capacityId) ?? product.capacities[0];
    const glaze = product.glazes.find((g) => g.id === glazeId) ?? product.glazes[0];
    const price = calculateCeramicPrice(
      product.basePrice,
      capacity.priceMultiplier,
      glaze.surcharge,
      product.discountPercent,
    );

    const key = `${product.id}__${capacity.id}__${glaze.id}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item,
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          code: product.code,
          name: product.name,
          image: product.image,
          capacityId: capacity.id,
          capacityLabel: capacity.label,
          glazeId: glaze.id,
          glazeName: glaze.name,
          unitPrice: price.finalPrice,
          quantity,
        },
      ];
    });
    setToastMessage(`Đã thêm ${product.name} vào giỏ trà cụ.`);
  };

  const handleUpdateQuantity = (key: string, nextQty: number) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: nextQty } : item)),
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  return (
    <div className="min-h-screen bg-[#F5F7F6] text-[#142238]">
      <Header
        cartCount={cartTotals.itemCount}
        onOpenCart={() => {
          setToastMessage(null);
          setCartOpen(true);
        }}
      />

      <main>
        <HeroSection />

        <ProductCatalogSection
          products={CERAMIC_PRODUCTS}
          selectedCategory={selectedCategory}
          searchQuery={searchQuery}
          sortBy={sortBy}
          onCategoryChange={setSelectedCategory}
          onSearchChange={setSearchQuery}
          onSortChange={setSortBy}
          onSelectProduct={setActiveProduct}
        />

        <TeaPairingSection
          products={CERAMIC_PRODUCTS}
          onSelectProduct={setActiveProduct}
        />

        <ShowcaseAndGuaranteeSection
          products={CERAMIC_PRODUCTS}
          onSelectProduct={setActiveProduct}
        />

        <ConsultationSection />

        <JournalSection onSelectArticle={setActiveArticle} />
      </main>

      <Footer />

      <ProductConfigModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      <ArticleModal article={activeArticle} onClose={() => setActiveArticle(null)} />

      {toastMessage && !cartOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-md border border-white/15 bg-[#182B49] px-4 py-3 text-xs font-medium text-white shadow-xl"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="font-semibold text-[#8AC4B6] underline underline-offset-4 hover:text-white"
          >
            Xem giỏ
          </button>
        </div>
      )}
    </div>
  );
}
