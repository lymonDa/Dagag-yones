import { useState, useCallback } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/components/feature/AuthProvider';
import { useOrderNotifications } from '@/hooks/useOrderNotifications';
import type { NewOrderData } from '@/hooks/useOrderNotifications';
import NotificationToast from '@/pages/admin/components/NotificationToast';

interface NavItem {
  path: string;
  label_ar: string;
  label_en: string;
  icon: string;
}

const navItems: NavItem[] = [
  { path: '/admin', label_ar: 'لوحة التحكم', label_en: 'Dashboard', icon: 'ri-dashboard-line' },
  { path: '/admin/orders', label_ar: 'الطلبات', label_en: 'Orders', icon: 'ri-shopping-bag-line' },
  { path: '/admin/products', label_ar: 'المنتجات', label_en: 'Products', icon: 'ri-restaurant-line' },
  { path: '/admin/offers', label_ar: 'العروض', label_en: 'Offers', icon: 'ri-gift-line' },
  { path: '/admin/events', label_ar: 'الفعاليات', label_en: 'Events', icon: 'ri-calendar-event-line' },
  { path: '/admin/messages', label_ar: 'الرسائل', label_en: 'Messages', icon: 'ri-message-2-line' },
  { path: '/admin/content', label_ar: 'المحتوى', label_en: 'Content', icon: 'ri-pages-line' },
  { path: '/admin/users', label_ar: 'المستخدمين', label_en: 'Users', icon: 'ri-group-line' },
  { path: '/admin/activity', label_ar: 'سجل النشاط', label_en: 'Activity', icon: 'ri-history-line' },
  { path: '/admin/settings', label_ar: 'الإعدادات', label_en: 'Settings', icon: 'ri-settings-3-line' },
];

export default function AdminLayout() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';
  const location = useLocation();
  const navigate = useNavigate();
  const { profile, signOut } = useAuth();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [lastOrderId, setLastOrderId] = useState<string | null>(null);

  const isActive = (path: string) => {
    if (path === '/admin') return location.pathname === '/admin';
    return location.pathname.startsWith(path);
  };

  const isOnOrdersPage = location.pathname.startsWith('/admin/orders');

  const handleNewOrder = useCallback((order: NewOrderData) => {
    // Always dispatch toast notification
    window.dispatchEvent(new CustomEvent('admin:new-order', { detail: order }));

    // Increment badge — but only if NOT on the orders page
    if (!isOnOrdersPage) {
      setUnreadCount((prev) => prev + 1);
    }
    setLastOrderId(order.id);
  }, [isOnOrdersPage]);

  useOrderNotifications({ onNewOrder: handleNewOrder });

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const currentNavItem = navItems.find((item) => isActive(item.path));

  const clearNotifications = () => {
    setUnreadCount(0);
  };

  return (
    <div className="min-h-screen bg-background-50 flex">
      {/* Notification Toast — floating bottom-left */}
      <NotificationToast />

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-background-950/40 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 bottom-0 z-50 w-64 bg-background-50 border-r border-background-200/70 flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto ${
          sidebarOpen ? 'translate-x-0 right-0' : '-translate-x-full lg:translate-x-0'
        } ${isArabic ? 'right-0' : 'left-0'}`}
      >
        {/* Brand */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-background-200/70">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="w-9 h-9 flex items-center justify-center rounded-full bg-primary-500 text-background-50 font-heading font-bold text-base">
              {isArabic ? 'ي' : 'Y'}
            </span>
            <span className="text-base font-heading font-bold text-foreground-950 whitespace-nowrap">
              {isArabic ? 'دجاج يونس' : 'Dagag Younes'}
            </span>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden w-8 h-8 flex items-center justify-center rounded-full text-foreground-500 hover:bg-background-200 transition-colors cursor-pointer"
          >
            <i className="ri-close-line" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-3 px-3">
          <p className="px-3 mb-2 text-xs font-label font-semibold text-foreground-400 uppercase tracking-wider">
            {isArabic ? 'القائمة' : 'Menu'}
          </p>
          {navItems.map((item) => {
            const active = isActive(item.path);
            const isOrders = item.path === '/admin/orders';
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => {
                  setSidebarOpen(false);
                  if (isOrders) clearNotifications();
                }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-label font-medium transition-all duration-150 mb-0.5 cursor-pointer ${
                  active
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-foreground-600 hover:text-foreground-900 hover:bg-background-100'
                }`}
              >
                <span className={`w-8 h-8 flex items-center justify-center rounded-md text-base relative ${
                  active ? 'bg-primary-500 text-background-50' : 'bg-background-100 text-foreground-500'
                }`}>
                  <i className={item.icon} />
                </span>
                <span className="whitespace-nowrap flex items-center gap-2">
                  {isArabic ? item.label_ar : item.label_en}
                  {isOrders && unreadCount > 0 && (
                    <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-accent-500 text-background-50 text-[10px] font-label font-bold animate-pulse">
                      {unreadCount > 99 ? '99+' : unreadCount}
                    </span>
                  )}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* User */}
        <div className="border-t border-background-200/70 p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-secondary-100 flex items-center justify-center text-secondary-600 font-heading font-bold text-sm flex-shrink-0">
              {profile?.full_name?.[0] || '?'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-heading font-semibold text-foreground-950 truncate">
                {profile?.full_name || (isArabic ? 'أدمن' : 'Admin')}
              </p>
              <p className="text-xs text-foreground-500 font-body capitalize">
                {profile?.role || 'admin'}
              </p>
            </div>
            <button
              onClick={handleSignOut}
              className="w-8 h-8 flex items-center justify-center rounded-md text-foreground-400 hover:text-accent-500 hover:bg-accent-50 transition-colors cursor-pointer flex-shrink-0"
              title={isArabic ? 'تسجيل الخروج' : 'Logout'}
            >
              <i className="ri-logout-box-r-line" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-background-50/80 backdrop-blur-md border-b border-background-200/70 px-4 md:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-md text-foreground-600 hover:bg-background-200 transition-colors cursor-pointer"
            >
              <i className="ri-menu-line text-lg" />
            </button>
            <div>
              <h1 className="text-base font-heading font-bold text-foreground-950">
                {currentNavItem ? (isArabic ? currentNavItem.label_ar : currentNavItem.label_en) : (isArabic ? 'لوحة التحكم' : 'Dashboard')}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* Notification Bell */}
            <button
              onClick={() => {
                clearNotifications();
                navigate('/admin/orders');
              }}
              className="relative w-9 h-9 flex items-center justify-center rounded-md text-foreground-500 hover:text-foreground-700 hover:bg-background-100 transition-colors cursor-pointer"
              title={isArabic ? 'الطلبات الجديدة' : 'New Orders'}
            >
              <i className="ri-notification-3-line text-lg" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] flex items-center justify-center rounded-full bg-accent-500 text-background-50 text-[10px] font-label font-bold px-1 animate-pulse">
                  {unreadCount > 99 ? '99+' : unreadCount}
                </span>
              )}
            </button>

            <Link
              to="/"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-label font-medium text-foreground-500 hover:text-foreground-700 hover:bg-background-100 transition-colors cursor-pointer"
            >
              <i className="ri-external-link-line" />
              {isArabic ? 'الموقع' : 'View Site'}
            </Link>
            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse hidden sm:block" />
            <span className="text-xs text-foreground-400 font-body hidden sm:block">
              {isArabic ? 'متصل' : 'Online'}
            </span>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-4 md:p-6 lg:p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}