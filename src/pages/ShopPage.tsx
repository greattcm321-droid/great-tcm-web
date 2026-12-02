import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, Coffee, MessageCircle, Minus, Plus, ShoppingBag } from 'lucide-react';
import { SHOP_PRODUCTS } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { useSEO } from '../hooks/useSEO';
import { buildShopOrderWhatsAppUrl } from '../services/whatsapp';
import { SectionHeader } from '../components/ui/SectionHeader';

export const ShopPage: React.FC = () => {
  const { language, pick } = useLanguage();
  const [searchParams] = useSearchParams();
  const highlightedId = searchParams.get('highlight') ?? '';

  const [categoryFilter, setCategoryFilter] = useState<'all' | 'tea' | 'wellness'>('all');
  const [cart, setCart] = useState<Record<string, number>>({});

  useSEO({
    title:
      language === 'zh-HK'
        ? '杞子商店｜專屬體質養生花茶與療程券 – 杞子中醫診所 Great TCM'
        : 'Goji Shop｜Constitution Herbal Teas & Wellness Passes – Great TCM',
    description:
      language === 'zh-HK'
        ? '嚴選無硫磺道地藥材調配六款體質養生茶飲及痛症針灸療程券，支持 WhatsApp 預留及上環診所取貨。'
        : 'Explore constitution-matched herbal tea blends and acupuncture wellness passes from Great TCM Goji Shop.',
  });

  const filteredProducts = useMemo(() => {
    return SHOP_PRODUCTS.filter(
      (item) => categoryFilter === 'all' || item.category === categoryFilter
    );
  }, [categoryFilter]);

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const nextQty = (prev[id] ?? 0) + delta;
      if (nextQty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const cartItems = useMemo(() => {
    return Object.entries(cart)
      .map(([id, quantity]) => {
        const product = SHOP_PRODUCTS.find((p) => p.id === id);
        if (!product) return null;
        return { product, quantity };
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  }, [cart]);

  const totalAmount = cartItems.reduce(
    (sum, entry) => sum + entry.product.priceHkd * entry.quantity,
    0
  );

  const checkoutWhatsAppUrl = buildShopOrderWhatsAppUrl({
    language,
    items: cartItems.map((entry) => ({
      title: pick(entry.product.title),
      quantity: entry.quantity,
      priceHkd: entry.product.priceHkd,
    })),
  });

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          eyebrow={language === 'zh-HK' ? '本草日常・體質配搭' : 'HERBAL WELLNESS COLLECTION'}
          title={language === 'zh-HK' ? '杞子商店 Goji Shop' : 'Goji Shop'}
          subtitle={
            language === 'zh-HK'
              ? '由註冊中醫師監製配伍，嚴選無硫磺道地花茶藥材與痛症療程方案。選好心水項目即可一鍵經 WhatsApp 預留取貨或郵寄。'
              : 'Practitioner-formulated herbal tea blends and treatment packages. Select your items to reserve directly via WhatsApp.'
          }
        />

        {/* Category Filter + Quiz Hint */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white/85 border border-rice-border rounded-2xl p-4">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all' as const, label: language === 'zh-HK' ? '全部商品' : 'All Items' },
              { id: 'tea' as const, label: language === 'zh-HK' ? '體質養生花茶' : 'Herbal Teas' },
              { id: 'wellness' as const, label: language === 'zh-HK' ? '診所療程券' : 'Wellness Passes' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  categoryFilter === tab.id
                    ? 'bg-pine text-white'
                    : 'bg-rice-secondary text-ink-muted hover:text-pine'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <Link
            to="/quiz"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-goji hover:underline"
          >
            <Coffee className="w-4 h-4" />
            <span>
              {language === 'zh-HK'
                ? '不確定適合哪款茶？先做體質分析 →'
                : 'Unsure which blend fits? Take the Body Quiz →'}
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Product Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProducts.map((product) => {
              const qty = cart[product.id] ?? 0;
              const isHighlighted = highlightedId === product.id;

              return (
                <article
                  key={product.id}
                  className={`bg-white/95 rounded-2xl p-6 shadow-paper flex flex-col justify-between border transition-all ${
                    isHighlighted
                      ? 'border-goji ring-2 ring-goji/20'
                      : 'border-rice-border hover:border-bronze'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        {product.badge && (
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-goji-tint text-goji text-[11px] font-semibold mb-1.5">
                            {pick(product.badge)}
                          </span>
                        )}
                        {isHighlighted && (
                          <span className="ml-1.5 inline-block px-2.5 py-0.5 rounded-full bg-pine text-white text-[11px] font-semibold mb-1.5">
                            {language === 'zh-HK' ? '體質測試推薦' : 'Quiz Match'}
                          </span>
                        )}
                        <h2 className="font-serif text-lg sm:text-xl font-bold text-pine">
                          {pick(product.title)}
                        </h2>
                        <p className="text-xs text-ink-muted mt-0.5">{pick(product.subtitle)}</p>
                      </div>
                      <span className="font-serif text-lg font-bold text-goji shrink-0">
                        HK${product.priceHkd}
                      </span>
                    </div>

                    <div className="text-xs text-ink-muted space-y-2 bg-rice/80 border border-rice-border/70 rounded-xl p-3.5">
                      <p>
                        <strong className="text-pine">
                          {language === 'zh-HK' ? '規格：' : 'Unit: '}
                        </strong>
                        {pick(product.unitLabel)}
                      </p>
                      <p>
                        <strong className="text-pine">
                          {language === 'zh-HK' ? '成分／內容：' : 'Ingredients: '}
                        </strong>
                        {pick(product.ingredients)}
                      </p>
                      <p>
                        <strong className="text-pine">
                          {language === 'zh-HK' ? '沖泡／使用：' : 'Usage: '}
                        </strong>
                        {pick(product.brewingOrUsage)}
                      </p>
                      <p>
                        <strong className="text-pine">
                          {language === 'zh-HK' ? '適合人士：' : 'Best for: '}
                        </strong>
                        {pick(product.suitableFor)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-rice-border flex items-center justify-between gap-3">
                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, 1)}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-pine hover:bg-pine-dark text-white text-xs sm:text-sm font-medium transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                        <span>{language === 'zh-HK' ? '加入預留清單' : 'Add to Inquiry List'}</span>
                      </button>
                    ) : (
                      <div className="w-full flex items-center justify-between gap-2 bg-pine-tint rounded-xl px-3 py-2 border border-pine/20">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-pine">
                          <Check className="w-3.5 h-3.5" />
                          {language === 'zh-HK' ? '已選' : 'Selected'}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => updateQty(product.id, -1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 rounded-lg bg-white border border-rice-border flex items-center justify-center text-pine hover:border-pine"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-5 text-center text-sm font-bold text-pine">{qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(product.id, 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 rounded-lg bg-white border border-rice-border flex items-center justify-center text-pine hover:border-pine"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Sticky Inquiry / Order Summary */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-white border border-rice-border rounded-3xl p-6 shadow-paper neo-corner-frame space-y-5">
            <div className="flex items-center gap-2.5 border-b border-rice-border pb-4">
              <ShoppingBag className="w-5 h-5 text-goji" />
              <h2 className="font-serif text-lg font-bold text-pine">
                {language === 'zh-HK' ? '預留查詢清單' : 'Reservation List'}
              </h2>
            </div>

            {cartItems.length === 0 ? (
              <p className="text-sm text-ink-muted leading-relaxed py-4">
                {language === 'zh-HK'
                  ? '點選左側產品加入清單後，系統會自動為你整理 WhatsApp 預留訊息，方便到上環診所取貨或查詢順豐安排。'
                  : 'Select items on the left to build a pre-filled WhatsApp reservation message for clinic pickup or delivery.'}
              </p>
            ) : (
              <div className="space-y-4">
                <ul className="space-y-3 text-sm">
                  {cartItems.map(({ product, quantity }) => (
                    <li
                      key={product.id}
                      className="flex items-start justify-between gap-2 pb-2 border-b border-rice-border/60"
                    >
                      <div>
                        <p className="font-medium text-pine">{pick(product.title)}</p>
                        <p className="text-xs text-ink-caption">
                          HK${product.priceHkd} × {quantity}
                        </p>
                      </div>
                      <span className="font-semibold text-ink">
                        HK${product.priceHkd * quantity}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-sm font-medium text-ink-muted">
                    {language === 'zh-HK' ? '預算總額' : 'Estimated Total'}
                  </span>
                  <span className="font-serif text-xl font-bold text-goji">HK${totalAmount}</span>
                </div>

                <a
                  href={checkoutWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-goji hover:bg-goji-dark text-white text-sm font-semibold shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>
                    {language === 'zh-HK' ? '經 WhatsApp 確認預留' : 'Reserve via WhatsApp'}
                  </span>
                </a>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
};
