import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useCart } from '@/context/CartContext';

export default function CartDrawer() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';
  const { items, isOpen, totalItems, subtotal, closeDrawer, removeItem, updateQuantity } = useCart();

  const deliveryFee = 20;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeDrawer}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 z-50 h-full w-full sm:w-[440px] bg-background-50 shadow-xl transform transition-transform duration-300 ease-out flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-background-200/70">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 flex items-center justify-center rounded-full bg-primary-100 text-primary-500">
              <i className="ri-shopping-basket-2-line text-lg" />
            </span>
            <div>
              <h2 className="text-base font-heading font-bold text-foreground-950">
                {isArabic ? 'سلتك' : 'Your Cart'}
              </h2>
              <p className="text-xs text-foreground-500 font-body">
                {totalItems > 0
                  ? `${totalItems} ${isArabic ? 'منتج' : 'item'}${totalItems !== 1 ? (isArabic ? '' : 's') : ''}`
                  : isArabic
                    ? 'فارغة'
                    : 'Empty'}
              </p>
            </div>
          </div>
          <button
            onClick={closeDrawer}
            className="w-9 h-9 flex items-center justify-center rounded-full text-foreground-500 hover:bg-background-200 hover:text-foreground-800 transition-colors cursor-pointer"
            aria-label={isArabic ? 'إغلاق' : 'Close'}
          >
            <i className="ri-close-line text-lg" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4">
              <div className="w-20 h-20 flex items-center justify-center rounded-full bg-background-100">
                <i className="ri-shopping-basket-line text-3xl text-foreground-300" />
              </div>
              <div>
                <p className="text-foreground-700 font-heading font-semibold text-base">
                  {isArabic ? 'سلتك فاضية!' : 'Your cart is empty!'}
                </p>
                <p className="text-sm text-foreground-500 font-body mt-1">
                  {isArabic
                    ? 'يلا نضيف شوية أكل لذيذ من المنيو'
                    : "Let's add some delicious food from the menu"}
                </p>
              </div>
              <Link
                to="/menu"
                onClick={closeDrawer}
                className="px-6 py-2.5 bg-primary-500 text-background-50 text-sm font-label font-semibold rounded-md hover:bg-primary-600 transition-colors whitespace-nowrap cursor-pointer"
              >
                {isArabic ? 'تصفح المنيو' : 'Browse Menu'}
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.productId}
                  className="flex gap-3 p-3 rounded-lg bg-background-50 border border-background-200/70"
                >
                  {/* Image */}
                  <div className="w-20 h-20 rounded-md overflow-hidden flex-shrink-0">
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
                    <p className="text-sm font-heading font-bold text-foreground-900 mt-1">
                      {item.price} {isArabic ? 'ج' : 'EGP'}
                    </p>

                    {/* Quantity */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center rounded-md bg-background-200 text-foreground-600 hover:bg-background-300 transition-colors cursor-pointer"
                        aria-label={isArabic ? 'تقليل' : 'Decrease'}
                      >
                        <i className="ri-subtract-line text-sm" />
                      </button>
                      <span className="w-8 text-center text-sm font-label font-semibold text-foreground-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center rounded-md bg-background-200 text-foreground-600 hover:bg-background-300 transition-colors cursor-pointer"
                        aria-label={isArabic ? 'زيادة' : 'Increase'}
                      >
                        <i className="ri-add-line text-sm" />
                      </button>
                    </div>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeItem(item.productId)}
                    className="w-8 h-8 flex items-center justify-center flex-shrink-0 rounded-md text-foreground-400 hover:text-accent-500 hover:bg-accent-50 transition-colors cursor-pointer self-start"
                    aria-label={isArabic ? 'حذف' : 'Remove'}
                  >
                    <i className="ri-delete-bin-6-line" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-background-200/70 px-5 py-4 space-y-3">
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
                {subtotal + deliveryFee} {isArabic ? 'ج' : 'EGP'}
              </span>
            </div>
            <Link
              to="/checkout"
              onClick={closeDrawer}
              className="block w-full py-3 bg-primary-500 text-background-50 text-sm font-label font-semibold rounded-md hover:bg-primary-600 active:scale-[0.98] transition-all duration-200 text-center whitespace-nowrap cursor-pointer"
            >
              {isArabic ? 'إتمام الطلب' : 'Checkout'}
            </Link>
          </div>
        )}
      </div>
    </>
  );
}