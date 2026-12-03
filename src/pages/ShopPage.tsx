import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Minus, Plus } from 'lucide-react';
import { SHOP_PRODUCTS } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/useSEO';
import { buildShopOrderWhatsAppUrl } from '../services/whatsapp';
import { SectionHeader } from '../components/ui/SectionHeader';

export const ShopPage: React.FC = () => {
  const { language, pick } = useLanguage();
  const [searchParams] = useSearchParams();
  const highlightedId = searchParams.get('highlight') ?? '';

  const [categoryFilter, setCategoryFilter] = useState<'all' | 'tea' | 'wellness'>('all');
  const [cart, setCart] = useState<Record<string, number>>({});

  usePageMeta({
    title:
      language === 'zh-HK'
        ? '杞子商店｜專屬體質養生花茶與療程券 – 杞子中醫診所 Great TCM'
        : 'Goji Shop｜Constitution Herbal Teas & Wellness Passes – Great TCM',
    description:
      language === 'zh-HK'
        ? '嚴選無硫磺道地藥材調配六款體質養生茶飲及痛症針灸療程券，支持 WhatsApp 預留及上環診所取貨。'
        : 'Explore constitution-matched herbal tea blends and acupuncture wellness passes from Great TCM Goji Shop.',
    canonicalPath: '/shop',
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
    <div className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <SectionHeader
          eyebrow={language === 'zh-HK' ? '本草日常・體質配搭' : 'HERBAL WELLNESS COLLECTION'}
          title={language === 'zh-HK' ? '杞子商店 Goji Shop' : 'Goji Shop'}
          subtitle={
            language === 'zh-HK'
              ? '由註冊中醫師監製配伍，嚴選無硫磺道地花茶藥材與痛症療程方案。選好項目即可一鍵經 WhatsApp 預留取貨。'
              : 'Practitioner-formulated herbal tea blends and treatment packages. Select your items to reserve directly via WhatsApp.'
          }
        />

        {/* Hairline Filter Bar */}
        <div className="border-y border-hairline py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-6">
            {[
              { id: 'all' as const, label: language === 'zh-HK' ? '全部商品' : 'All Items' },
              { id: 'tea' as const, label: language === 'zh-HK' ? '體質養生花茶' : 'Herbal Teas' },
              {
                id: 'wellness' as const,
                label: language === 'zh-HK' ? '診所療程券' : 'Wellness Passes',
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id)}
                className={`py-1.5 text-xs sm:text-sm border-b-2 transition-colors min-h-[40px] ${
                  categoryFilter === tab.id
                    ? 'border-persimmon text-sumi font-medium'
                    : 'border-transparent text-sumi-stone hover:text-sumi'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <Link
            to="/quiz"
            className="text-xs sm:text-sm text-sumi-stone hover:text-persimmon transition-colors"
          >
            {language === 'zh-HK'
              ? '不確定適合哪款茶？先做體質分析 →'
              : 'Unsure which blend fits? Take the Body Quiz →'}
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Borderless Product Grid */}
          <div className="lg:col-span-8 divide-y divide-hairline border-b border-hairline">
            {filteredProducts.map((product) => {
              const qty = cart[product.id] ?? 0;
              const isHighlighted = highlightedId === product.id;

              return (
                <article
                  key={product.id}
                  className={`py-8 grid grid-cols-1 md:grid-cols-12 gap-6 ${
                    isHighlighted ? 'bg-clay/70 px-4 sm:px-6 -mx-4 sm:-mx-6' : ''
                  }`}
                >
                  <div className="md:col-span-8 space-y-3">
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      {product.badge && (
                        <span className="text-persimmon font-medium tracking-wider">
                          {pick(product.badge)}
                        </span>
                      )}
                      {isHighlighted && (
                        <span className="text-reishi font-medium tracking-wider">
                          · {language === 'zh-HK' ? '體質測試推薦' : 'Quiz Match'}
                        </span>
                      )}
                      <span className="text-sumi-caption">{pick(product.unitLabel)}</span>
                    </div>

                    <h2 className="font-serif text-xl sm:text-2xl font-medium text-sumi">
                      {pick(product.title)}
                    </h2>
                    <p className="text-sm text-sumi-stone">{pick(product.subtitle)}</p>

                    <div className="text-xs sm:text-sm text-sumi-stone space-y-1.5 pt-2 leading-[1.8]">
                      <p>
                        <span className="text-sumi font-medium">
                          {language === 'zh-HK' ? '成分：' : 'Ingredients: '}
                        </span>
                        {pick(product.ingredients)}
                      </p>
                      <p>
                        <span className="text-sumi font-medium">
                          {language === 'zh-HK' ? '用法：' : 'Usage: '}
                        </span>
                        {pick(product.brewingOrUsage)}
                      </p>
                      <p>
                        <span className="text-sumi font-medium">
                          {language === 'zh-HK' ? '適合：' : 'Best for: '}
                        </span>
                        {pick(product.suitableFor)}
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-4 flex flex-col justify-between md:items-end gap-4">
                    <span className="font-serif text-2xl font-medium text-sumi">
                      HK${product.priceHkd}
                    </span>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, 1)}
                        className="w-full md:w-auto px-5 py-2.5 border border-sumi text-sumi hover:bg-roast hover:border-roast hover:text-sumi-light text-xs sm:text-sm tracking-wide transition-colors min-h-[44px]"
                      >
                        {language === 'zh-HK' ? '加入清單 +' : 'Add +'}
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-3 border border-hairline bg-washi px-3 py-1.5 min-h-[44px]">
                        <button
                          type="button"
                          onClick={() => updateQty(product.id, -1)}
                          aria-label="Decrease quantity"
                          className="w-8 h-8 flex items-center justify-center text-sumi hover:text-persimmon"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-5 text-center text-sm font-medium text-sumi">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(product.id, 1)}
                          aria-label="Increase quantity"
                          className="w-8 h-8 flex items-center justify-center text-sumi hover:text-persimmon"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Sticky Reservation List */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-clay border border-hairline p-6 sm:p-8 space-y-6">
            <h2 className="font-serif text-xl font-medium text-sumi border-b border-hairline pb-4">
              {language === 'zh-HK' ? '預留查詢清單' : 'Reservation List'}
            </h2>

            {cartItems.length === 0 ? (
              <p className="text-sm text-sumi-stone leading-[1.9]">
                {language === 'zh-HK'
                  ? '點選左側產品加入清單後，系統會整理預留訊息，方便到上環診所取貨或查詢順豐安排。'
                  : 'Select items on the left to build a pre-filled WhatsApp reservation message for clinic pickup or delivery.'}
              </p>
            ) : (
              <div className="space-y-5">
                <ul className="divide-y divide-hairline border-b border-hairline text-sm">
                  {cartItems.map(({ product, quantity }) => (
                    <li key={product.id} className="py-3 flex items-start justify-between gap-2">
                      <div>
                        <p className="font-medium text-sumi">{pick(product.title)}</p>
                        <p className="text-xs text-sumi-caption">
                          HK${product.priceHkd} × {quantity}
                        </p>
                      </div>
                      <span className="font-medium text-sumi">
                        HK${product.priceHkd * quantity}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-sumi-stone">
                    {language === 'zh-HK' ? '預算總額' : 'Estimated Total'}
                  </span>
                  <span className="font-serif text-2xl font-medium text-sumi">
                    HK${totalAmount}
                  </span>
                </div>

                <a
                  href={checkoutWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center px-5 py-3.5 bg-roast hover:bg-persimmon text-sumi-light text-sm tracking-[0.14em] transition-colors min-h-[44px]"
                >
                  {language === 'zh-HK' ? '經 WhatsApp 確認預留' : 'Reserve via WhatsApp'}
                </a>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
};
