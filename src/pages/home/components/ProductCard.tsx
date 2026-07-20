import { useTranslation } from 'react-i18next';
import { useCart } from '@/context/CartContext';
import type { MenuProduct } from '@/mocks/menuProducts';

interface ProductCardProps {
  product: MenuProduct;
}

function SpiceLevel({ level }: { level: number }) {
  if (level === 0) return null;
  return (
    <div className="flex items-center gap-0.5" title={`Spice ${level}/3`}>
      {[1, 2, 3].map((i) => (
        <span key={i} className={`text-xs ${i <= level ? 'text-accent-500' : 'text-background-300'}`}>
          🌶️
        </span>
      ))}
    </div>
  );
}

export default function ProductCard({ product }: ProductCardProps) {
  const { i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';
  const { addItem } = useCart();

  const name = isArabic ? product.name_ar : product.name_en;
  const desc = isArabic ? product.description_ar : product.description_en;
  const badge = isArabic ? product.badge : (product.badge_en || product.badge);

  const handleAdd = () => {
    addItem(product);
  };

  return (
    <div className="group relative bg-background-50 rounded-lg overflow-hidden border border-background-200/70 hover:border-primary-300 transition-all duration-300 cursor-pointer">
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={product.image}
          alt={name}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
        {/* Badge */}
        {badge && (
          <span className="absolute top-3 left-3 px-3 py-1 bg-accent-500 text-background-50 text-xs font-label font-semibold rounded-full whitespace-nowrap">
            {badge}
          </span>
        )}
        {/* Old Price Badge */}
        {product.old_price && (
          <span className="absolute top-3 right-3 px-2.5 py-1 bg-background-50/90 backdrop-blur-sm text-foreground-500 text-xs font-label font-medium rounded-full line-through whitespace-nowrap">
            {product.old_price} {isArabic ? 'ج' : 'EGP'}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-base font-heading font-bold text-foreground-950 line-clamp-1">
          {name}
        </h3>
        <p className="mt-1.5 text-sm text-foreground-600 font-body leading-relaxed line-clamp-2">
          {desc}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-4 mt-3">
          <SpiceLevel level={product.spice_level} />
          <span className="flex items-center gap-1 text-xs text-foreground-500">
            <i className="ri-time-line text-foreground-400" />
            {product.prep_time} {isArabic ? 'دقيقة' : 'min'}
          </span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-background-200/70">
          <span className="text-lg font-heading font-bold text-foreground-950 whitespace-nowrap">
            {product.price} <span className="text-sm font-body font-medium text-foreground-500">{isArabic ? 'ج' : 'EGP'}</span>
          </span>
          <button
            className="flex items-center gap-1.5 px-4 py-2 bg-primary-500 text-background-50 text-sm font-label font-semibold rounded-md hover:bg-primary-600 active:scale-95 transition-all duration-200 whitespace-nowrap cursor-pointer"
            onClick={handleAdd}
          >
            <i className="ri-add-line" />
            {isArabic ? 'أضف' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  );
}