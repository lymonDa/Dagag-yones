import { useTranslation } from 'react-i18next';
import { useCart } from '@/context/CartContext';

export default function OrderSummary() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';
  const { items, subtotal } = useCart();

  const deliveryFee = 20;
  const total = subtotal + deliveryFee;
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="bg-background-50 rounded-lg border border-background-200/70 overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-background-200/70">
        <h2 className="text-lg font-heading font-bold text-foreground-950">
          {isArabic ? 'طلبك' : 'Your Order'}
        </h2>
        <p className="text-xs text-foreground-500 font-body mt-0.5">
          {totalItems} {isArabic ? 'منتج' : 'item'}{totalItems !== 1 ? (isArabic ? '' : 's') : ''}
        </p>
      </div>

      {/* Items */}
      <div className="px-5 py-4 space-y-3 max-h-[360px] overflow-y-auto">
        {items.map((item) => (
          <div key={item.productId} className="flex items-center gap-3">
            {/* Image */}
            <div className="w-14 h-14 rounded-md overflow-hidden flex-shrink-0 bg-background-100">
              <img
                src={item.image}
                alt={isArabic ? item.name_ar : item.name_en}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-heading font-semibold text-foreground-950 truncate">
                {isArabic ? item.name_ar : item.name_en}
              </h4>
              <p className="text-xs text-foreground-500 font-body mt-0.5">
                {isArabic ? 'الكمية' : 'Qty'}: {item.quantity}
              </p>
            </div>

            {/* Price */}
            <span className="text-sm font-heading font-bold text-foreground-900 whitespace-nowrap">
              {item.price * item.quantity} {isArabic ? 'ج' : 'EGP'}
            </span>
          </div>
        ))}
      </div>

      {/* Totals */}
      <div className="px-5 py-4 border-t border-background-200/70 bg-background-50 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-foreground-600 font-body">
            {isArabic ? 'المجموع الفرعي' : 'Subtotal'}
          </span>
          <span className="font-heading font-bold text-foreground-950">
            {subtotal} {isArabic ? 'ج' : 'EGP'}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-foreground-600 font-body">
            {isArabic ? 'رسوم التوصيل' : 'Delivery Fee'}
          </span>
          <span className="font-heading font-bold text-foreground-950">
            {deliveryFee} {isArabic ? 'ج' : 'EGP'}
          </span>
        </div>
        <div className="flex items-center justify-between text-base pt-2 border-t border-background-200/70">
          <span className="font-heading font-bold text-foreground-950">
            {isArabic ? 'الإجمالي' : 'Total'}
          </span>
          <span className="font-heading font-bold text-primary-600">
            {total} {isArabic ? 'ج' : 'EGP'}
          </span>
        </div>
      </div>
    </div>
  );
}