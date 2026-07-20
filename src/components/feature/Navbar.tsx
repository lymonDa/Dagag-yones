import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { useAuth } from '@/components/feature/AuthProvider';
import { useCart } from '@/context/CartContext';
import { useTranslation } from 'react-i18next';

const navLinks = [
  { path: '/', label: 'الرئيسية', label_en: 'Home' },
  { path: '/menu', label: 'المنيو', label_en: 'Menu' },
  { path: '/track', label: 'تتبع الطلب', label_en: 'Track Order' },
  { path: '/events', label: 'الفعاليات', label_en: 'Events' },
  { path: '/about', label: 'عن المطعم', label_en: 'About' },
];

export default function Navbar() {
  const { isScrolled } = useScrollPosition();
  const { user, isAdmin } = useAuth();
  const { totalItems, toggleDrawer } = useCart();
  const location = useLocation();
  const { i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background-50/95 backdrop-blur-md border-b border-background-200/70 py-3'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 whitespace-nowrap">
            <span className={`text-2xl md:text-3xl font-heading font-bold tracking-tight transition-colors duration-300 ${
              isScrolled ? 'text-foreground-950' : 'text-background-50'
            }`}>
              دجاج يونس
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative text-sm font-label font-medium whitespace-nowrap transition-colors duration-200 group ${
                  isScrolled
                    ? 'text-foreground-700 hover:text-foreground-950'
                    : 'text-background-50/90 hover:text-background-50'
                }`}
              >
                {isArabic ? link.label : link.label_en}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 rounded-full transition-all duration-200 group-hover:w-full ${
                  location.pathname === link.path ? 'w-full' : ''
                } ${
                  isScrolled ? 'bg-primary-500' : 'bg-background-50'
                }`} />
              </Link>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Cart */}
            <button
              onClick={toggleDrawer}
              className={`relative w-10 h-10 flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                isScrolled
                  ? 'text-foreground-700 hover:bg-background-200'
                  : 'text-background-50/90 hover:bg-background-50/10'
              }`}
              aria-label="السلة"
            >
              <i className="ri-shopping-basket-2-line text-lg" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 flex items-center justify-center bg-accent-500 text-background-50 text-xs font-bold rounded-full">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </button>

            {/* Auth */}
            {user ? (
              <div className="flex items-center gap-2">
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="px-4 py-2 bg-secondary-100 text-secondary-900 text-sm font-label font-semibold rounded-md hover:bg-secondary-200 transition-colors whitespace-nowrap"
                  >
                    لوحة التحكم
                  </Link>
                )}
                <Link
                  to="/account"
                  className={`px-4 py-2 text-sm font-label font-semibold rounded-md transition-colors whitespace-nowrap ${
                    isScrolled
                      ? 'bg-background-200 text-foreground-900 hover:bg-background-300'
                      : 'bg-background-50/10 text-background-50 hover:bg-background-50/20'
                  }`}
                >
                  حسابي
                </Link>
              </div>
            ) : (
              <Link
                to="/login"
                className={`px-4 py-2 text-sm font-label font-semibold rounded-md transition-colors whitespace-nowrap ${
                  isScrolled
                    ? 'bg-background-200 text-foreground-900 hover:bg-background-300'
                    : 'bg-background-50/10 text-background-50 hover:bg-background-50/20'
                }`}
              >
                دخول
              </Link>
            )}

            <Link
              to="/menu"
              className="px-5 py-2 bg-primary-500 text-background-50 text-sm font-label font-semibold rounded-md hover:bg-primary-600 transition-colors whitespace-nowrap cursor-pointer"
            >
              اطلب الآن
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="flex md:hidden items-center gap-2">
            {/* Mobile Cart */}
            <button
              onClick={toggleDrawer}
              className={`relative w-10 h-10 flex items-center justify-center rounded-md transition-colors cursor-pointer ${
                isScrolled
                  ? 'text-foreground-900 hover:bg-background-200'
                  : 'text-background-50 hover:bg-background-50/10'
              }`}
              aria-label="السلة"
            >
              <i className="ri-shopping-basket-2-line text-lg" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 flex items-center justify-center bg-accent-500 text-background-50 text-xs font-bold rounded-full">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`w-10 h-10 flex items-center justify-center rounded-md transition-colors ${
                isScrolled
                  ? 'text-foreground-900 hover:bg-background-200'
                  : 'text-background-50 hover:bg-background-50/10'
              }`}
              aria-label="القائمة"
            >
              <i className={`text-xl ${mobileOpen ? 'ri-close-line' : 'ri-menu-line'}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-background-950/40 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileOpen(false)}
      />
      <div
        className={`fixed top-0 right-0 z-50 h-full w-72 bg-background-50 shadow-lg transform transition-transform duration-300 ease-out md:hidden ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full pt-20 px-5">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-3 rounded-md text-sm font-label font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-foreground-700 hover:bg-background-100'
                }`}
              >
                {isArabic ? link.label : link.label_en}
              </Link>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-3">
            {user ? (
              <>
                <Link to="/account" className="px-4 py-3 bg-background-100 text-foreground-900 text-sm font-label font-medium rounded-md text-center hover:bg-background-200 transition-colors">
                  حسابي
                </Link>
                {isAdmin && (
                  <Link to="/admin" className="px-4 py-3 bg-secondary-100 text-secondary-900 text-sm font-label font-medium rounded-md text-center hover:bg-secondary-200 transition-colors">
                    لوحة التحكم
                  </Link>
                )}
              </>
            ) : (
              <Link to="/login" className="px-4 py-3 bg-background-100 text-foreground-900 text-sm font-label font-medium rounded-md text-center hover:bg-background-200 transition-colors">
                دخول
              </Link>
            )}
            <Link to="/menu" className="px-4 py-3 bg-primary-500 text-background-50 text-sm font-label font-semibold rounded-md text-center hover:bg-primary-600 transition-colors whitespace-nowrap">
              اطلب الآن
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}