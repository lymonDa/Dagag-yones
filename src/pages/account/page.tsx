import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/components/feature/AuthProvider';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';

interface OrderSummary {
  id: string;
  status: string;
  total: number;
  payment_method: string;
  created_at: string;
  item_count: number;
}

const statusLabels: Record<string, { ar: string; color: string }> = {
  pending: { ar: 'قيد الانتظار', color: 'bg-yellow-100 text-yellow-700' },
  awaiting_payment: { ar: 'بانتظار الدفع', color: 'bg-orange-100 text-orange-700' },
  confirmed: { ar: 'تم التأكيد', color: 'bg-blue-100 text-blue-700' },
  preparing: { ar: 'قيد التحضير', color: 'bg-purple-100 text-purple-700' },
  out_for_delivery: { ar: 'جاري التوصيل', color: 'bg-cyan-100 text-cyan-700' },
  delivered: { ar: 'تم التوصيل', color: 'bg-green-100 text-green-700' },
  cancelled: { ar: 'ملغي', color: 'bg-red-100 text-red-700' },
};

export default function AccountPage() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';
  const { profile, signOut } = useAuth();

  const [orders, setOrders] = useState<OrderSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const { data, error: dbErr } = await supabase
        .from('orders')
        .select('id, status, total, payment_method, created_at, order_items(count)')
        .eq('customer_phone', profile?.phone || '')
        .order('created_at', { ascending: false });

      if (dbErr) throw dbErr;

      const mapped = ((data as any[]) || []).map((o: any) => ({
        id: o.id,
        status: o.status,
        total: o.total,
        payment_method: o.payment_method,
        created_at: o.created_at,
        item_count: o.order_items?.[0]?.count || 0,
      }));
      setOrders(mapped);
    } catch (err: any) {
      setError(err?.message || '');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { if (profile) fetchOrders(); }, [profile]);

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Profile Section */}
        <div className="bg-background-50 rounded-lg border border-background-200/70 p-5 md:p-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center text-primary-500 font-heading font-bold text-2xl">
              {profile.full_name?.[0] || '?'}
            </div>
            <div className="flex-1">
              <h1 className="text-xl font-heading font-bold text-foreground-950">{profile.full_name}</h1>
              <p className="text-sm text-foreground-500 font-body" dir="ltr">{profile.phone}</p>
              <p className="text-xs text-foreground-400 font-body capitalize mt-0.5">{profile.role}</p>
            </div>
            <button
              onClick={() => signOut()}
              className="px-4 py-2 bg-background-100 text-foreground-700 text-sm font-label font-medium rounded-md hover:bg-background-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              {isArabic ? 'تسجيل الخروج' : 'Logout'}
            </button>
          </div>
        </div>

        {/* Orders History */}
        <div className="bg-background-50 rounded-lg border border-background-200/70 p-5 md:p-6">
          <h2 className="text-base font-heading font-bold text-foreground-950 mb-4">
            {isArabic ? 'طلباتي' : 'My Orders'}
          </h2>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : error ? (
            <div className="text-center py-8">
              <p className="text-sm text-foreground-500 mb-3">{error}</p>
              <button onClick={fetchOrders} className="px-4 py-2 bg-secondary-500 text-background-50 text-sm rounded-md cursor-pointer">{isArabic ? 'إعادة المحاولة' : 'Retry'}</button>
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-background-100 mb-4">
                <i className="ri-receipt-line text-2xl text-foreground-300" />
              </div>
              <p className="text-sm text-foreground-500 font-body mb-4">
                {isArabic ? 'مافيش طلبات لحد دلوقتي' : 'No orders yet'}
              </p>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-500 text-background-50 text-sm rounded-md hover:bg-primary-600 transition-colors cursor-pointer"
              >
                <i className="ri-restaurant-line" />
                {isArabic ? 'تصفح المنيو' : 'Browse Menu'}
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {orders.map((order) => {
                const statusInfo = statusLabels[order.status] || statusLabels.pending;
                return (
                  <Link
                    key={order.id}
                    to={`/orders/${order.id}/track`}
                    className="flex items-center justify-between p-4 rounded-lg border border-background-200/70 hover:border-primary-200 hover:bg-primary-50/30 transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <span className="w-10 h-10 flex items-center justify-center rounded-full bg-background-100 text-foreground-400">
                        <i className="ri-receipt-line" />
                      </span>
                      <div>
                        <p className="text-sm font-heading font-semibold text-foreground-950">
                          #{order.id.slice(0, 8).toUpperCase()}
                        </p>
                        <p className="text-xs text-foreground-500 font-body">
                          {order.item_count} {isArabic ? 'منتج' : 'item'} — {new Date(order.created_at).toLocaleDateString('ar-EG')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-label font-semibold ${statusInfo.color}`}>
                        {statusInfo.ar}
                      </span>
                      <span className="font-heading font-bold text-foreground-950 text-sm">{order.total} ج</span>
                      <i className="ri-arrow-left-line text-foreground-400" />
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}