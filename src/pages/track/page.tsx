import { useState, useEffect, useRef, type FormEvent } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { supabase } from '@/lib/supabase';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { getWebPageSchema } from '@/seo/schemas';

interface OrderItem {
  id: string;
  product_name_ar: string;
  quantity: number;
  unit_price: number;
  total_price: number;
}

interface OrderData {
  id: string;
  status: string;
  total: number;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  payment_method: string;
  delivery_notes: string | null;
  order_items: OrderItem[];
  created_at: string;
}

const statusSteps = [
  { key: 'pending', ar: 'قيد الانتظار', en: 'Pending', icon: 'ri-time-line' },
  { key: 'awaiting_payment', ar: 'بانتظار الدفع', en: 'Awaiting Payment', icon: 'ri-bank-card-line' },
  { key: 'confirmed', ar: 'تم التأكيد', en: 'Confirmed', icon: 'ri-check-double-line' },
  { key: 'preparing', ar: 'قيد التحضير', en: 'Preparing', icon: 'ri-restaurant-line' },
  { key: 'out_for_delivery', ar: 'جاري التوصيل', en: 'Out for Delivery', icon: 'ri-motorbike-line' },
  { key: 'delivered', ar: 'تم التوصيل', en: 'Delivered', icon: 'ri-home-4-line' },
];

export default function OrderTrackPage() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';
  const { orderId } = useParams<{ orderId: string }>();
  const navigate = useNavigate();
  const searchFormRef = useRef<HTMLFormElement>(null);

  const [order, setOrder] = useState<OrderData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Search state
  const [searchPhone, setSearchPhone] = useState('');
  const [searchOrderId, setSearchOrderId] = useState('');
  const [searchResults, setSearchResults] = useState<OrderData[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  // Load order by URL param ID
  useEffect(() => {
    const loadOrder = async () => {
      if (!orderId) { setLoading(false); return; }

      try {
        const { data, error: dbErr } = await supabase
          .from('orders')
          .select('id, status, total, customer_name, customer_phone, customer_address, payment_method, delivery_notes, created_at, order_items(*)')
          .eq('id', orderId)
          .maybeSingle();

        if (dbErr) throw dbErr;
        if (!data) setError(isArabic ? 'الطلب غير موجود' : 'Order not found');
        setOrder(data as OrderData | null);
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : '';
        setError(msg);
      } finally {
        setLoading(false);
      }
    };

    void loadOrder();
  }, [orderId, isArabic]);

  // Search handler
  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    setSearchError('');
    setSearchResults([]);
    setOrder(null);

    const phone = searchPhone.trim();
    const shortId = searchOrderId.trim().toUpperCase();

    if (!phone && !shortId) {
      setSearchError(isArabic ? 'اكتب رقم الهاتف أو رقم الطلب' : 'Enter a phone number or order ID');
      return;
    }

    setSearchLoading(true);
    setHasSearched(true);

    try {
      let query = supabase.from('orders').select('id, status, total, customer_name, customer_phone, customer_address, payment_method, delivery_notes, created_at, order_items(*)');

      if (phone) {
        query = query.eq('customer_phone', phone);
      }

      // If short ID provided, we filter client-side after fetching
      const { data, error: dbErr } = await query.order('created_at', { ascending: false }).limit(20);

      if (dbErr) throw dbErr;

      let results = (data as OrderData[]) || [];

      // Filter by short ID if provided
      if (shortId) {
        results = results.filter((o) => o.id.slice(0, 8).toUpperCase() === shortId);
      }

      if (results.length === 0) {
        setSearchError(isArabic ? 'مافيش طلبات متطابقة — تأكد من البيانات' : 'No matching orders found — check your details');
      }

      setSearchResults(results);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : (isArabic ? 'حدث خطأ في البحث' : 'Search failed');
      setSearchError(msg);
    } finally {
      setSearchLoading(false);
    }
  };

  // View single order from search results
  const viewOrder = (id: string) => {
    navigate(`/track/${id}`);
  };

  const currentStepIndex = order ? statusSteps.findIndex((s) => s.key === order.status) : 0;
  const isCancelled = order?.status === 'cancelled';

  // JSON-LD
  const webPageLD = JSON.stringify(
    getWebPageSchema(
      isArabic ? 'تتبع الطلب — دجاج يونس' : 'Track Order — Dagag Younes',
      isArabic
        ? 'تتبع طلبك من دجاج يونس — أدخل رقم الهاتف أو رقم الطلب عشان تعرف حالة طلبك خطوة بخطوة. توصيل سريع في قنا.'
        : 'Track your Dagag Younes order — enter your phone number or order ID to know your order status step by step. Fast delivery in Qena.',
      '/track',
    ),
  );

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen bg-background-50 flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // ── Search Results (multiple orders) ──
  const renderSearchResults = () => {
    if (!hasSearched) return null;

    return (
      <div className="max-w-3xl mx-auto">
        {/* Search Error */}
        {searchError && (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto flex items-center justify-center rounded-full bg-background-100 mb-6">
              <i className="ri-search-eye-line text-3xl text-foreground-300" />
            </div>
            <h2 className="text-lg font-heading font-bold text-foreground-950 mb-2">
              {isArabic ? 'لا توجد نتائج' : 'No Results'}
            </h2>
            <p className="text-sm text-foreground-500 font-body">{searchError}</p>
          </div>
        )}

        {/* Results list */}
        {searchResults.length > 0 && (
          <div>
            <h2 className="text-sm font-label font-semibold text-foreground-500 mb-3">
              {isArabic ? `تم العثور على ${searchResults.length} طلب` : `Found ${searchResults.length} order(s)`}
            </h2>
            <div className="space-y-3">
              {searchResults.map((o) => (
                <button
                  key={o.id}
                  onClick={() => viewOrder(o.id)}
                  className="w-full text-left bg-background-50 border border-background-200/70 rounded-lg p-4 hover:border-primary-300 hover:shadow-sm transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-10 h-10 flex items-center justify-center rounded-full bg-primary-100 text-primary-500 flex-shrink-0">
                        <i className="ri-receipt-line" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-heading font-bold text-foreground-950">
                          #{o.id.slice(0, 8).toUpperCase()}
                        </p>
                        <p className="text-xs text-foreground-500 font-body">
                          {o.customer_name} · {o.total} ج · {new Date(o.created_at).toLocaleDateString('ar-EG')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-label font-semibold ${
                        o.status === 'delivered' ? 'bg-primary-100 text-primary-700' :
                        o.status === 'cancelled' ? 'bg-accent-100 text-accent-700' :
                        o.status === 'out_for_delivery' ? 'bg-secondary-100 text-secondary-700' :
                        'bg-background-200 text-foreground-600'
                      }`}>
                        {statusSteps.find((s) => s.key === o.status)?.[isArabic ? 'ar' : 'en'] || o.status}
                      </span>
                      <i className="ri-arrow-left-s-line text-foreground-400" />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: webPageLD }} />
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* ── Not Found (from URL param) ── */}
        {(!order && !loading && (error || orderId)) ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto flex items-center justify-center rounded-full bg-background-100 mb-6">
              <i className="ri-search-eye-line text-3xl text-foreground-300" />
            </div>
            <h1 className="text-xl font-heading font-bold text-foreground-950 mb-2">
              {isArabic ? 'الطلب غير موجود' : 'Order Not Found'}
            </h1>
            <p className="text-sm text-foreground-500 font-body mb-6">
              {error || (isArabic ? 'تأكد من رقم الطلب وحاول مرة أخرى' : 'Please check the order number and try again')}
            </p>
            <Link to="/track" className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 text-background-50 text-sm rounded-md hover:bg-primary-600 transition-colors cursor-pointer">
              <i className="ri-search-line" />
              {isArabic ? 'البحث عن طلب آخر' : 'Search Another Order'}
            </Link>
          </div>
        ) : null}

        {/* ── Search Form (when no order loaded) ── */}
        {!order && !loading && !orderId && (
          <>
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-primary-100 text-primary-500 mb-4">
                <i className="ri-truck-line text-2xl" />
              </div>
              <h1 className="text-xl md:text-2xl font-heading font-bold text-foreground-950">
                {isArabic ? 'تتبع طلبك' : 'Track Your Order'}
              </h1>
              <p className="text-sm text-foreground-500 font-body mt-1">
                {isArabic ? 'ابحث برقم الهاتف أو رقم الطلب' : 'Search by phone number or order ID'}
              </p>
            </div>

            {/* Search Form */}
            <form ref={searchFormRef} onSubmit={handleSearch} noValidate className="max-w-md mx-auto mb-8">
              <div className="bg-background-50 rounded-lg border border-background-200/70 p-5 space-y-4">
                {/* Phone */}
                <div>
                  <label htmlFor="trackPhone" className="block text-sm font-label font-medium text-foreground-700 mb-1.5">
                    {isArabic ? 'رقم الهاتف' : 'Phone Number'}
                  </label>
                  <div className="flex items-center border border-background-300 rounded-md overflow-hidden focus-within:ring-2 focus-within:border-primary-400 focus-within:ring-primary-100 transition-all">
                    <span className="px-3 py-2.5 bg-background-100 text-sm font-body text-foreground-500 border-r border-background-300 whitespace-nowrap">+20</span>
                    <input
                      id="trackPhone"
                      type="tel"
                      value={searchPhone}
                      onChange={(e) => setSearchPhone(e.target.value.replace(/[^0-9]/g, ''))}
                      className="flex-1 px-4 py-2.5 bg-background-50 text-sm font-body text-foreground-900 placeholder:text-foreground-400 focus:outline-none"
                      placeholder="01001234567"
                      maxLength={11}
                      dir="ltr"
                    />
                  </div>
                </div>

                {/* Divider */}
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-background-200" />
                  <span className="text-xs text-foreground-400 font-body whitespace-nowrap">
                    {isArabic ? 'أو' : 'or'}
                  </span>
                  <div className="flex-1 h-px bg-background-200" />
                </div>

                {/* Order ID */}
                <div>
                  <label htmlFor="trackOrderId" className="block text-sm font-label font-medium text-foreground-700 mb-1.5">
                    {isArabic ? 'رقم الطلب' : 'Order Number'}
                  </label>
                  <input
                    id="trackOrderId"
                    type="text"
                    value={searchOrderId}
                    onChange={(e) => setSearchOrderId(e.target.value.toUpperCase())}
                    className="w-full px-4 py-2.5 bg-background-50 border border-background-300 rounded-md text-sm font-body text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
                    placeholder={isArabic ? 'مثلاً: ABC12345' : 'e.g. ABC12345'}
                    maxLength={20}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={searchLoading}
                  className="w-full py-3 bg-primary-500 text-background-50 text-sm font-label font-semibold rounded-md hover:bg-primary-600 disabled:opacity-60 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
                >
                  {searchLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-background-50/30 border-t-background-50 rounded-full animate-spin" />
                      {isArabic ? 'جارِ البحث...' : 'Searching...'}
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <i className="ri-search-line" />
                      {isArabic ? 'بحث' : 'Search'}
                    </span>
                  )}
                </button>
              </div>
            </form>

            {/* Search Results */}
            {renderSearchResults()}
          </>
        )}

        {/* ── Single Order Detail (loaded via URL param) ── */}
        {order && !loading && (
          <>
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-primary-100 text-primary-500 mb-4">
                <i className="ri-truck-line text-2xl" />
              </div>
              <h1 className="text-xl md:text-2xl font-heading font-bold text-foreground-950">
                {isArabic ? 'تتبع الطلب' : 'Track Order'}
              </h1>
              <p className="text-sm text-foreground-500 font-body mt-1">
                #{order.id.slice(0, 8).toUpperCase()}
              </p>
            </div>

            {/* Cancelled Banner */}
            {isCancelled && (
              <div className="mb-6 p-4 bg-accent-50 border border-accent-200 rounded-lg text-center">
                <i className="ri-close-circle-line text-2xl text-accent-500 mb-1 block" />
                <p className="text-sm font-heading font-bold text-accent-700">
                  {isArabic ? 'تم إلغاء هذا الطلب' : 'This order has been cancelled'}
                </p>
              </div>
            )}

            {/* Status Stepper */}
            <div className="bg-background-50 rounded-lg border border-background-200/70 p-5 md:p-6 mb-6">
              <h2 className="text-sm font-heading font-bold text-foreground-950 mb-4">
                {isArabic ? 'حالة الطلب' : 'Order Status'}
              </h2>
              <div className="flex items-center overflow-x-auto pb-1">
                {statusSteps.map((step, i) => {
                  const isCompleted = i < currentStepIndex;
                  const isCurrent = i === currentStepIndex && !isCancelled;
                  const isFuture = i > currentStepIndex || isCancelled;

                  return (
                    <div key={step.key} className="flex-1 flex flex-col items-center relative min-w-[72px]">
                      {/* Connector */}
                      {i > 0 && (
                        <div
                          className={`absolute top-4 h-0.5 -translate-y-1/2 ${
                            isCompleted ? 'bg-primary-500' : 'bg-background-200'
                          }`}
                          style={{ right: '50%', width: 'calc(100% - 2rem)' }}
                        />
                      )}
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm z-10 ${
                        isCompleted ? 'bg-primary-500 text-background-50' :
                        isCurrent ? 'bg-primary-100 text-primary-600 ring-2 ring-primary-400' :
                        'bg-background-200 text-foreground-400'
                      }`}>
                        {isCompleted ? <i className="ri-check-line" /> : <i className={step.icon} />}
                      </div>
                      <span className={`text-[11px] mt-2 text-center font-label font-medium leading-tight ${
                        isCurrent ? 'text-foreground-950' : 'text-foreground-400'
                      }`}>
                        {isArabic ? step.ar : step.en}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Order Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Customer Info */}
              <div className="bg-background-50 rounded-lg border border-background-200/70 p-5">
                <h3 className="text-sm font-heading font-bold text-foreground-950 mb-4">
                  {isArabic ? 'بيانات العميل' : 'Customer Info'}
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between gap-2">
                    <span className="text-foreground-500 font-body whitespace-nowrap">{isArabic ? 'الاسم' : 'Name'}</span>
                    <span className="font-heading font-semibold text-foreground-900 text-right">{order.customer_name}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-foreground-500 font-body whitespace-nowrap">{isArabic ? 'الهاتف' : 'Phone'}</span>
                    <span className="font-heading font-semibold text-foreground-900" dir="ltr">{order.customer_phone}</span>
                  </div>
                  {order.customer_address && (
                    <div className="flex justify-between gap-2">
                      <span className="text-foreground-500 font-body whitespace-nowrap">{isArabic ? 'العنوان' : 'Address'}</span>
                      <span className="font-heading font-semibold text-foreground-900 text-right">{order.customer_address}</span>
                    </div>
                  )}
                  <div className="flex justify-between gap-2">
                    <span className="text-foreground-500 font-body whitespace-nowrap">{isArabic ? 'الدفع' : 'Payment'}</span>
                    <span className="font-heading font-semibold text-foreground-900">
                      {order.payment_method === 'cash_on_delivery' ? (isArabic ? 'كاش' : 'Cash on Delivery') : (isArabic ? 'فودافون كاش' : 'Vodafone Cash')}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-foreground-500 font-body whitespace-nowrap">{isArabic ? 'التاريخ' : 'Date'}</span>
                    <span className="font-heading font-semibold text-foreground-900">
                      {new Date(order.created_at).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' })}
                    </span>
                  </div>
                  {order.delivery_notes && (
                    <div className="flex justify-between gap-2">
                      <span className="text-foreground-500 font-body whitespace-nowrap">{isArabic ? 'ملاحظات' : 'Notes'}</span>
                      <span className="font-body text-foreground-700 text-right text-xs">{order.delivery_notes}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Items */}
              <div className="bg-background-50 rounded-lg border border-background-200/70 p-5">
                <h3 className="text-sm font-heading font-bold text-foreground-950 mb-4">
                  {isArabic ? 'المنتجات' : 'Items'}
                </h3>
                <div className="space-y-2">
                  {order.order_items?.map((item) => (
                    <div key={item.id} className="flex items-center justify-between text-sm py-1.5 border-b border-background-100 last:border-0 gap-2">
                      <span className="text-foreground-700 font-body">{item.product_name_ar} × {item.quantity}</span>
                      <span className="font-heading font-semibold text-foreground-900 whitespace-nowrap">{item.total_price} ج</span>
                    </div>
                  ))}
                  <div className="flex items-center justify-between text-sm pt-2 mt-2 border-t border-background-200">
                    <span className="font-heading font-bold text-foreground-950">{isArabic ? 'الإجمالي' : 'Total'}</span>
                    <span className="font-heading font-bold text-primary-600 text-base">{order.total} ج</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Back to search */}
            <div className="text-center mt-6">
              <Link
                to="/track"
                className="inline-flex items-center gap-2 text-sm text-foreground-500 hover:text-foreground-700 font-body transition-colors cursor-pointer"
              >
                <i className="ri-search-line" />
                {isArabic ? 'البحث عن طلب آخر' : 'Search Another Order'}
              </Link>
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}