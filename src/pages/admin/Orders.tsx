import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import ReceiptModal from '@/pages/admin/components/ReceiptModal';

interface Order {
  id: string;
  customer_name: string;
  customer_phone: string;
  status: string;
  total: number;
  payment_method: string;
  created_at: string;
}

const statusLabels: Record<string, { ar: string; en: string; color: string }> = {
  pending: { ar: 'قيد الانتظار', en: 'Pending', color: 'bg-secondary-100 text-secondary-700' },
  awaiting_payment: { ar: 'بانتظار الدفع', en: 'Awaiting Payment', color: 'bg-accent-100 text-accent-700' },
  confirmed: { ar: 'مؤكد', en: 'Confirmed', color: 'bg-primary-100 text-primary-700' },
  preparing: { ar: 'قيد التحضير', en: 'Preparing', color: 'bg-secondary-200 text-secondary-800' },
  out_for_delivery: { ar: 'جاري التوصيل', en: 'Out for Delivery', color: 'bg-primary-50 text-primary-600' },
  delivered: { ar: 'تم التوصيل', en: 'Delivered', color: 'bg-primary-100 text-primary-700' },
  cancelled: { ar: 'ملغي', en: 'Cancelled', color: 'bg-accent-50 text-accent-600' },
};

const nextStatus: Record<string, string> = {
  pending: 'confirmed',
  awaiting_payment: 'confirmed',
  confirmed: 'preparing',
  preparing: 'out_for_delivery',
  out_for_delivery: 'delivered',
};

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [receiptOrderId, setReceiptOrderId] = useState<string | null>(null);

  const fetchOrders = async () => {
    setLoading(true);
    setError('');
    try {
      let query = supabase.from('orders').select('*').order('created_at', { ascending: false });

      if (filter !== 'all') {
        query = query.eq('status', filter);
      }

      const { data, error: dbErr } = await query;
      if (dbErr) throw dbErr;
      setOrders((data as Order[]) || []);
    } catch (err: any) {
      setError(err?.message || 'Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, [filter]);

  const advanceStatus = async (orderId: string, currentStatus: string) => {
    const next = nextStatus[currentStatus];
    if (!next) return;

    setUpdatingId(orderId);
    setError('');
    const { error: dbErr } = await supabase
      .from('orders')
      .update({ status: next, updated_at: new Date().toISOString() })
      .eq('id', orderId);

    if (dbErr) {
      setError(dbErr?.message || 'فشل تحديث الحالة');
    } else {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: next } : o))
      );
    }
    setUpdatingId(null);
  };

  const cancelOrder = async (orderId: string) => {
    if (!confirm('هل أنت متأكد من إلغاء الطلب؟')) return;

    setUpdatingId(orderId);
    setError('');
    const { error: dbErr } = await supabase
      .from('orders')
      .update({ status: 'cancelled', updated_at: new Date().toISOString() })
      .eq('id', orderId);

    if (dbErr) {
      setError(dbErr?.message || 'فشل إلغاء الطلب');
    } else {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: 'cancelled' } : o))
      );
    }
    setUpdatingId(null);
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>;
  }

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { key: 'all', ar: 'الكل', en: 'All' },
          { key: 'pending', ar: 'قيد الانتظار', en: 'Pending' },
          { key: 'confirmed', ar: 'مؤكد', en: 'Confirmed' },
          { key: 'preparing', ar: 'قيد التحضير', en: 'Preparing' },
          { key: 'out_for_delivery', ar: 'جاري التوصيل', en: 'Out for Delivery' },
          { key: 'delivered', ar: 'تم التوصيل', en: 'Delivered' },
        ].map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-3 py-1.5 rounded-full text-xs font-label font-medium transition-colors whitespace-nowrap cursor-pointer ${
              filter === f.key ? 'bg-primary-500 text-background-50' : 'bg-background-100 text-foreground-600 hover:bg-background-200'
            }`}
          >
            {f.ar}
          </button>
        ))}
        {error && <span className="text-xs text-accent-500 ml-auto">{error}</span>}
      </div>

      {/* Orders Table */}
      <div className="bg-background-50 rounded-lg border border-background-200/70 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-background-200/70 bg-background-100">
                <th className="text-right px-4 py-3 text-xs font-label font-semibold text-foreground-500">رقم الطلب</th>
                <th className="text-right px-4 py-3 text-xs font-label font-semibold text-foreground-500">العميل</th>
                <th className="text-right px-4 py-3 text-xs font-label font-semibold text-foreground-500">الهاتف</th>
                <th className="text-right px-4 py-3 text-xs font-label font-semibold text-foreground-500">المبلغ</th>
                <th className="text-right px-4 py-3 text-xs font-label font-semibold text-foreground-500">الحالة</th>
                <th className="text-right px-4 py-3 text-xs font-label font-semibold text-foreground-500">التاريخ</th>
                <th className="text-right px-4 py-3 text-xs font-label font-semibold text-foreground-500">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-foreground-400 font-body">لا توجد طلبات</td>
                </tr>
              ) : (
                orders.map((order) => {
                  const statusInfo = statusLabels[order.status] || statusLabels.pending;
                  const hasNext = !!nextStatus[order.status];
                  return (
                    <tr
                      key={order.id}
                      onClick={() => setReceiptOrderId(order.id)}
                      className="border-b border-background-100 hover:bg-background-50/50 transition-colors cursor-pointer"
                    >
                      <td className="px-4 py-3 font-mono text-xs text-foreground-600">#{order.id.slice(0, 8)}</td>
                      <td className="px-4 py-3 font-heading font-semibold text-foreground-900">{order.customer_name}</td>
                      <td className="px-4 py-3 text-foreground-600 font-body" dir="ltr">{order.customer_phone}</td>
                      <td className="px-4 py-3 font-heading font-bold text-foreground-950">{order.total} ج</td>
                      <td className="px-4 py-3">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-label font-semibold ${statusInfo.color}`}>
                          {statusInfo.ar}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-foreground-500 font-body">
                        {new Date(order.created_at).toLocaleDateString('ar-EG')}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={(e) => { e.stopPropagation(); setReceiptOrderId(order.id); }}
                            className="w-7 h-7 flex items-center justify-center rounded text-foreground-400 hover:text-primary-600 hover:bg-primary-50 transition-colors cursor-pointer"
                            title="معاينة الطلب"
                          >
                            <i className="ri-eye-line" />
                          </button>
                          {hasNext && (
                            <button
                              onClick={(e) => { e.stopPropagation(); advanceStatus(order.id, order.status); }}
                              disabled={updatingId === order.id}
                              className="px-2.5 py-1 rounded text-xs font-label font-medium bg-primary-100 text-primary-600 hover:bg-primary-200 transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
                            >
                              {updatingId === order.id ? '...' : 'تقديم'}
                            </button>
                          )}
                          {order.status !== 'cancelled' && order.status !== 'delivered' && (
                            <button
                              onClick={(e) => { e.stopPropagation(); cancelOrder(order.id); }}
                              disabled={updatingId === order.id}
                              className="px-2.5 py-1 rounded text-xs font-label font-medium bg-accent-50 text-accent-600 hover:bg-accent-100 transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
                            >
                              إلغاء
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Receipt Modal */}
      {receiptOrderId && (
        <ReceiptModal
          orderId={receiptOrderId}
          onClose={() => setReceiptOrderId(null)}
        />
      )}
    </div>
  );
}