import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { products, categories } from '@/mocks/menuProducts';
import type { CategoryInfo, MenuProduct } from '@/mocks/menuProducts';
import ProductCard from '@/pages/home/components/ProductCard';

export default function MenuSection() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';
  const [activeCategory, setActiveCategory] = useState<CategoryInfo['key']>('main');

  const filteredProducts: MenuProduct[] = products.filter(
    (p) => p.category === activeCategory
  );

  const activeCat = categories.find((c) => c.key === activeCategory)!;

  return (
    <section className="py-14 md:py-20 bg-background-100">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-14">
          <span className="inline-block px-3 py-1 bg-accent-100 text-accent-700 text-xs font-label font-semibold rounded-full mb-4">
            {isArabic ? 'المنيو' : 'Our Menu'}
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground-950">
            {isArabic ? 'أشهى الأطباق' : 'Most Popular Dishes'}
          </h2>
          <p className="mt-3 text-sm md:text-base text-foreground-600 font-body max-w-xl mx-auto">
            {isArabic
              ? 'اكتشف تشكيلتنا من دجاج يونس المقرمش — كل طبق معمول بحب وبوصفة سرية من مطبخنا'
              : 'Discover our selection of crispy Dagag Younes chicken — every dish made with love and our secret recipe'}
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center mb-10">
          <div className="inline-flex items-center bg-background-50 rounded-full p-1 border border-background-200/70 gap-1 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-label font-medium whitespace-nowrap transition-all duration-200 ${
                  activeCategory === cat.key
                    ? 'bg-primary-500 text-background-50 shadow-sm'
                    : 'text-foreground-600 hover:text-foreground-900 hover:bg-background-100'
                }`}
              >
                <i className={`${cat.icon} text-base`} />
                <span className="hidden sm:inline">{isArabic ? cat.name_ar : cat.name_en}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View Full Menu */}
        <div className="text-center mt-10">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 px-6 py-3 bg-secondary-500 text-background-50 text-sm font-label font-semibold rounded-md hover:bg-secondary-600 transition-colors whitespace-nowrap cursor-pointer"
          >
            {isArabic ? 'عرض المنيو كاملًا' : 'View Full Menu'}
            <i className="ri-arrow-left-line" />
          </Link>
        </div>
      </div>
    </section>
  );
}