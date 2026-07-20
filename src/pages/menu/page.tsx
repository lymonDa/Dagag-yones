import { useState, useMemo, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import ProductCard from '@/pages/home/components/ProductCard';
import { products, categories } from '@/mocks/menuProducts';
import type { CategoryInfo, MenuProduct } from '@/mocks/menuProducts';
import { getMenuSchema, getWebPageSchema } from '@/seo/schemas';

type SortMode = 'default' | 'price-asc' | 'price-desc';

export default function MenuPage() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';

  // Build JSON-LD schema for menu
  const menuSchemaItems = useMemo(
    () =>
      products.map((p) => {
        const cat = categories.find((c) => c.key === p.category);
        return {
          id: p.id,
          name_ar: p.name_ar,
          name_en: p.name_en,
          description_ar: p.description_ar,
          description_en: p.description_en,
          price: p.price,
          category_ar: cat?.name_ar || '',
          category_en: cat?.name_en || '',
        };
      }),
    [],
  );

  const menuLD = JSON.stringify(getMenuSchema(menuSchemaItems, isArabic));
  const webPageLD = JSON.stringify(
    getWebPageSchema(
      isArabic ? 'منيو دجاج يونس — قائمة الطعام الكاملة' : 'Dagag Younes Menu — Full Food Menu',
      isArabic
        ? 'استعرض منيو دجاج يونس الكامل — وجبات رئيسية، سندوتشات، إضافات ومشروبات. اطلب أونلاين من الكورنيش قنا.'
        : 'Browse the full Dagag Younes menu — main meals, sandwiches, sides & drinks. Order online from the Corniche, Qena.',
      '/menu',
    ),
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryInfo['key'] | 'all'>('all');
  const [sortMode, setSortMode] = useState<SortMode>('default');
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // ── Scroll to top button visibility ──
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ── Filter + Sort ──
  const filteredProducts: MenuProduct[] = useMemo(() => {
    let result = [...products];

    // Category filter
    if (activeCategory !== 'all') {
      result = result.filter((p) => p.category === activeCategory);
    }

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.name_ar.toLowerCase().includes(q) ||
          p.name_en.toLowerCase().includes(q) ||
          p.description_ar.toLowerCase().includes(q) ||
          p.description_en.toLowerCase().includes(q)
      );
    }

    // Sort
    if (sortMode === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortMode === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [activeCategory, searchQuery, sortMode]);

  const hasActiveFilters = searchQuery.trim() !== '' || activeCategory !== 'all' || sortMode !== 'default';

  const clearFilters = useCallback(() => {
    setSearchQuery('');
    setActiveCategory('all');
    setSortMode('default');
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sortLabel = () => {
    if (sortMode === 'price-asc') return isArabic ? 'السعر: من الأقل للأعلى' : 'Price: Low → High';
    if (sortMode === 'price-desc') return isArabic ? 'السعر: من الأعلى للأقل' : 'Price: High → Low';
    return isArabic ? 'ترتيب افتراضي' : 'Default';
  };

  return (
    <div className="min-h-screen bg-background-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: menuLD }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: webPageLD }} />
      <Navbar />

      {/* ── Hero Header ── */}
      <section className="relative h-[320px] md:h-[420px] w-full overflow-hidden">
        <img
          src="https://readdy.ai/api/search-image?query=Overhead%20flat%20lay%20of%20crispy%20golden%20fried%20chicken%20pieces%20scattered%20on%20dark%20charcoal%20slate%20surface%20with%20fresh%20herbs%20rosemary%20thyme%20scattered%20around%20dramatic%20warm%20lighting%20rich%20amber%20tones%20deep%20shadows%20cinematic%20food%20photography%20rich%20textures%20artistic%20composition&width=1920&height=900&seq=menu-hero-01&orientation=landscape"
          alt={isArabic ? 'منيو دجاج يونس' : 'Dagag Younes Menu'}
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <span className="inline-block px-3 py-1 bg-primary-500/90 text-background-50 text-xs font-label font-semibold rounded-full mb-4 backdrop-blur-sm">
            {isArabic ? 'قائمة الطعام' : 'Food Menu'}
          </span>
          <h1 className="text-3xl md:text-6xl font-heading font-bold text-background-50">
            {isArabic ? 'المنيو' : 'Our Menu'}
          </h1>
          <p className="mt-3 text-sm md:text-base text-background-50/80 font-body max-w-lg">
            {isArabic
              ? 'استكشف تشكيلتنا الكاملة — كل طبق تحفة بطعم الملوك'
              : 'Explore our full lineup — every dish a masterpiece fit for royalty'}
          </p>
        </div>
      </section>

      {/* ── Search + Filter Bar ── */}
      <section className="sticky top-[72px] z-30 bg-background-50/95 backdrop-blur-md border-b border-background-200/70">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3">
          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">

            {/* Search */}
            <div className="relative flex-1 min-w-0">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <i className="ri-search-line text-foreground-400" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isArabic ? 'ابحث عن طبقك المفضل...' : 'Search for your favorite dish...'}
                className="w-full pl-10 pr-4 py-2.5 bg-background-50 border border-background-300 rounded-md text-sm font-body text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-foreground-400 hover:text-foreground-600 transition-colors cursor-pointer"
                >
                  <i className="ri-close-circle-fill" />
                </button>
              )}
            </div>

            {/* Sort */}
            <div className="relative">
              <button
                onClick={() => setShowSortDropdown(!showSortDropdown)}
                className="flex items-center gap-2 px-4 py-2.5 bg-background-50 border border-background-300 rounded-md text-sm font-label font-medium text-foreground-700 hover:border-primary-300 transition-colors whitespace-nowrap cursor-pointer"
              >
                <i className="ri-sort-desc text-foreground-400" />
                <span className="max-w-[120px] truncate">{sortLabel()}</span>
                <i className={`ri-arrow-down-s-line text-foreground-400 transition-transform duration-200 ${showSortDropdown ? 'rotate-180' : ''}`} />
              </button>
              {showSortDropdown && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowSortDropdown(false)} />
                  <div className="absolute right-0 mt-1 w-48 bg-background-50 border border-background-200 rounded-lg shadow-lg z-20 py-1 overflow-hidden">
                    {[
                      { mode: 'default' as SortMode, label_ar: 'ترتيب افتراضي', label_en: 'Default Order' },
                      { mode: 'price-asc' as SortMode, label_ar: 'السعر: من الأقل للأعلى', label_en: 'Price: Low to High' },
                      { mode: 'price-desc' as SortMode, label_ar: 'السعر: من الأعلى للأقل', label_en: 'Price: High to Low' },
                    ].map((opt) => (
                      <button
                        key={opt.mode}
                        onClick={() => { setSortMode(opt.mode); setShowSortDropdown(false); }}
                        className={`w-full text-right px-4 py-2 text-sm font-body transition-colors cursor-pointer whitespace-nowrap ${
                          sortMode === opt.mode
                            ? 'bg-primary-50 text-primary-700 font-medium'
                            : 'text-foreground-700 hover:bg-background-100'
                        }`}
                      >
                        {isArabic ? opt.label_ar : opt.label_en}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1.5 px-4 py-2.5 text-sm font-label font-medium text-accent-600 hover:text-accent-700 hover:bg-accent-50 rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <i className="ri-close-line" />
                {isArabic ? 'مسح الفلاتر' : 'Clear'}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── Category Tabs ── */}
      <section className="bg-background-100 border-b border-background-200/70">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
            {/* All */}
            <button
              onClick={() => setActiveCategory('all')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-label font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-primary-500 text-background-50'
                  : 'bg-background-50 text-foreground-600 hover:text-foreground-900 border border-background-200'
              }`}
            >
              <i className="ri-apps-2-line text-base" />
              <span>{isArabic ? 'الكل' : 'All'}</span>
            </button>

            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-label font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  activeCategory === cat.key
                    ? 'bg-primary-500 text-background-50'
                    : 'bg-background-50 text-foreground-600 hover:text-foreground-900 border border-background-200'
                }`}
              >
                <i className={`${cat.icon} text-base`} />
                <span className="hidden sm:inline">{isArabic ? cat.name_ar : cat.name_en}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Results Info ── */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-4">
        <div className="flex items-center gap-2 text-sm text-foreground-500 font-body">
          <span className="font-medium text-foreground-900">{filteredProducts.length}</span>
          <span>{isArabic ? 'نتيجة' : 'results'}</span>
          {activeCategory !== 'all' && (
            <span className="px-2 py-0.5 bg-secondary-100 text-secondary-700 text-xs font-label font-medium rounded-full">
              {isArabic
                ? categories.find((c) => c.key === activeCategory)!.name_ar
                : categories.find((c) => c.key === activeCategory)!.name_en}
            </span>
          )}
        </div>
      </section>

      {/* ── Products Grid ── */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-10 md:pb-14">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredProducts.map((product, idx) => (
              <div
                key={product.id}
                className="opacity-0 animate-[fadeInUp_0.4s_ease-out_forwards]"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          /* ── No Results ── */
          <div className="flex flex-col items-center justify-center py-16 md:py-24 text-center">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-background-100 flex items-center justify-center mb-6">
              <i className="ri-search-line text-3xl md:text-4xl text-foreground-300" />
            </div>
            <h3 className="text-lg md:text-xl font-heading font-bold text-foreground-900 mb-2">
              {isArabic ? 'ما لقيناش النتيجة دي!' : 'No results found!'}
            </h3>
            <p className="text-sm text-foreground-500 font-body max-w-sm mb-6">
              {isArabic
                ? 'جرب تبحث بحاجة تانية أو غير الفلتر'
                : 'Try a different search or change the filter'}
            </p>
            <button
              onClick={clearFilters}
              className="flex items-center gap-2 px-5 py-2.5 bg-primary-500 text-background-50 text-sm font-label font-semibold rounded-md hover:bg-primary-600 transition-colors whitespace-nowrap cursor-pointer"
            >
              <i className="ri-refresh-line" />
              {isArabic ? 'عرض كل المنتجات' : 'Show All Products'}
            </button>
          </div>
        )}
      </section>

      {/* ── Back to Top ── */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 w-11 h-11 flex items-center justify-center bg-primary-500 text-background-50 rounded-full shadow-lg hover:bg-primary-600 transition-all duration-200 cursor-pointer animate-[fadeIn_0.3s_ease-out]"
          aria-label={isArabic ? 'رجوع للأعلى' : 'Back to top'}
        >
          <i className="ri-arrow-up-line text-lg" />
        </button>
      )}

      <Footer />

      {/* ── Keyframes injected once ── */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}