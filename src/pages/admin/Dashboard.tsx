import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';

interface Stats {
  totalOrders: number;
  totalRevenue: number;
  todayOrders: number;
  activeProducts: number;
  pendingOrders: number;
  monthlyOrders: number[];
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    totalOrders: 0, totalRevenue: 0, todayOrders: 0, activeProducts: 0, pendingOrders: 0,
    monthlyOrders: [0, 0, 0, 0, 0, 0, 0],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStats = () => {
    setLoading(true);
    setError('');

    Promise.all([
      supabase.from('orders').select('id, total, status, created_at', { count: 'exact' }),
      supabase.from('products').select('id', { count: 'exact' }).eq('is_available', true),
    ])
      .then(([{ data: orders, error: ordErr }, { count: productCount, error: prodErr }]) => {
        if (ordErr) throw ordErr;
        if (prodErr) throw prodErr;

        const today = new Date().toISOString().slice(0, 10);
        const orderList = (orders as any[]) || [];

        const todayOrders = orderList.filter((o: any) => o.created_at?.startsWith(today)).length;
        const totalRevenue = orderList.reduce((sum: number, o: any) => sum + (o.total || 0), 0);
        const pendingOrders = orderList.filter((o: any) => o.status === 'pending' || o.status === 'awaiting_payment').length;

        const days = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
        const monthlyOrders = days.map((_, i) => {
          const d = new Date();
          d.setDate(d.getDate() - (6 - i));
          const ds = d.toISOString().slice(0, 10);
          return orderList.filter((o: any) => o.created_at?.startsWith(ds)).length;
        });

        setStats({
          totalOrders: orderList.length,
          totalRevenue,
          todayOrders,
          activeProducts: productCount || 0,
          pendingOrders,
          monthlyOrders,
        });
      })
      .catch((err: any) => setError(err?.message || 'Failed to load stats'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchStats(); }, []);

  const statCards = [
    { label: 'إجمالي الطلبات', labelEn: 'Total Orders', value: stats.totalOrders, icon: 'ri-shopping-bag-line', bgClass: 'bg-primary-100', textClass: 'text-primary-500' },
    { label: 'الإيرادات (ج)', labelEn: 'Revenue (EGP)', value: `${stats.totalRevenue.toLocaleString()}`, icon: 'ri-money-dollar-circle-line', bgClass: 'bg-accent-100', textClass: 'text-accent-500' },
    { label: 'طلبات اليوم', labelEn: 'Today Orders', value: stats.todayOrders, icon: 'ri-calendar-check-line', bgClass: 'bg-secondary-100', textClass: 'text-secondary-600' },
    { label: 'منتجات نشطة', labelEn: 'Active Products', value: stats.activeProducts, icon: 'ri-restaurant-line', bgClass: 'bg-primary-100', textClass: 'text-primary-500' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-sm text-foreground-500 mb-3">{error}</p>
        <button onClick={fetchStats} className="px-4 py-2 bg-secondary-500 text-background-50 text-sm rounded-md cursor-pointer">إعادة المحاولة</button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div key={card.label} className="bg-background-50 rounded-lg border border-background-200/70 p-5">
            <div className="flex items-center justify-between mb-3">
              <span className={`w-10 h-10 flex items-center justify-center rounded-full ${card.bgClass} ${card.textClass}`}>
                <i className={`${card.icon} text-lg`} />
              </span>
              {card.label === 'طلبات اليوم' && stats.pendingOrders > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-accent-100 text-accent-600 text-xs font-label font-semibold">
                  {stats.pendingOrders} معلق
                </span>
              )}
            </div>
            <p className="text-2xl font-heading font-bold text-foreground-950">{card.value}</p>
            <p className="text-xs text-foreground-500 font-body mt-1">{card.label}</p>
          </div>
        ))}
      </div>

      {/* Chart + Recent */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Bar Chart (simple) */}
        <div className="lg:col-span-2 bg-background-50 rounded-lg border border-background-200/70 p-5">
          <h3 className="text-sm font-heading font-bold text-foreground-950 mb-4">الطلبات — آخر ٧ أيام</h3>
          <div className="flex items-end gap-3 h-40">
            {stats.monthlyOrders.map((val, i) => {
              const maxVal = Math.max(...stats.monthlyOrders, 1);
              const pct = (val / maxVal) * 100;
              const days = ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                  <span className="text-xs font-heading font-bold text-foreground-700">{val}</span>
                  <div className="w-full bg-primary-500 rounded-t-md transition-all duration-500" style={{ height: `${pct}%`, minHeight: val > 0 ? '8px' : '2px', opacity: val > 0 ? 1 : 0.2 }} />
                  <span className="text-xs text-foreground-400 font-body">{days[i]}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-background-50 rounded-lg border border-background-200/70 p-5">
          <h3 className="text-sm font-heading font-bold text-foreground-950 mb-4">إجراءات سريعة</h3>
          <div className="space-y-2">
            {[
              { label: 'إضافة منتج جديد', icon: 'ri-add-circle-line', path: '/admin/products' },
              { label: 'إنشاء عرض جديد', icon: 'ri-gift-line', path: '/admin/offers' },
              { label: 'إضافة فعالية', icon: 'ri-calendar-event-line', path: '/admin/events' },
              { label: 'عرض الرسائل', icon: 'ri-message-2-line', path: '/admin/messages' },
            ].map((action) => (
              <Link
                key={action.label}
                to={action.path}
                className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-body text-foreground-600 hover:text-foreground-900 hover:bg-background-100 transition-colors cursor-pointer"
              >
                <span className="w-8 h-8 flex items-center justify-center rounded-md bg-background-100 text-foreground-500">
                  <i className={action.icon} />
                </span>
                {action.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}