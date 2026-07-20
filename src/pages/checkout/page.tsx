import { useState, useRef, useEffect, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useCart } from '@/context/CartContext';
import { supabase } from '@/lib/supabase';
import OrderSummary from '@/pages/checkout/components/OrderSummary';
import type { User } from '@supabase/supabase-js';

type PaymentMethod = 'cod' | 'vodafone_cash';
type OrderStatus = 'idle' | 'submitting' | 'success' | 'error';

interface FormErrors {
  customer_name?: string;
  customer_phone?: string;
  customer_address?: string;
}

const ANONYMOUS_USER_ID = '00000000-0000-0000-0000-000000000000';

export default function CheckoutPage() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const formRef = useRef<HTMLFormElement>(null);

  const deliveryFee = 20;
  const total = subtotal + deliveryFee;

  // Form state
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [deliveryNotes, setDeliveryNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [paymentProofFile, setPaymentProofFile] = useState<File | null>(null);

  // UI state
  const [orderStatus, setOrderStatus] = useState<OrderStatus>('idle');
  const [orderNumber, setOrderNumber] = useState('');
  const [orderFullId, setOrderFullId] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState('');

  // Auth state
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const isEmpty = items.length === 0;

  // ── Get current user on mount ──
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setCurrentUser(session?.user ?? null);
    });
  }, []);

  // ── Validation ──
  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!customerName.trim()) {
      newErrors.customer_name = isArabic ? 'الحقل ده مطلوب' : 'This field is required';
    }

    if (!customerPhone.trim()) {
      newErrors.customer_phone = isArabic ? 'الحقل ده مطلوب' : 'This field is required';
    } else if (!/^01[0125][0-9]{8}$/.test(customerPhone.trim())) {
      newErrors.customer_phone = isArabic
        ? 'رقم هاتف غير صحيح — يجب أن يبدأ بـ 01 ويتكون من 11 رقم'
        : 'Invalid phone number — must start with 01 and be 11 digits';
    }

    if (!customerAddress.trim()) {
      newErrors.customer_address = isArabic ? 'الحقل ده مطلوب' : 'This field is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── Submit ──
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (!validate()) return;

    setOrderStatus('submitting');

    try {
      let paymentProofUrl: string | null = null;

      // Upload payment proof if Vodafone Cash + file provided
      if (paymentMethod === 'vodafone_cash' && paymentProofFile) {
        const fileExt = paymentProofFile.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('payment-proofs')
          .upload(fileName, paymentProofFile);

        if (uploadError) throw uploadError;

        const { data: urlData } = supabase.storage
          .from('payment-proofs')
          .getPublicUrl(fileName);

        paymentProofUrl = urlData?.publicUrl ?? null;
      }

      // Insert order
      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .insert({
          user_id: currentUser?.id ?? ANONYMOUS_USER_ID,
          customer_name: customerName.trim(),
          customer_phone: customerPhone.trim(),
          customer_address: customerAddress.trim(),
          delivery_notes: deliveryNotes.trim() || null,
          payment_method: paymentMethod === 'cod' ? 'cash_on_delivery' : 'vodafone_cash',
          payment_status: paymentMethod === 'cod' ? 'pending' : (paymentProofUrl ? 'proof_uploaded' : 'pending'),
          status: paymentMethod === 'cod' ? 'pending' : 'awaiting_payment',
          subtotal,
          delivery_fee: deliveryFee,
          total,
          payment_proof_url: paymentProofUrl,
        })
        .select('id')
        .single();

      if (orderError) throw orderError;

      // Insert order items
      const orderItems = items.map((item) => ({
        order_id: orderData.id,
        product_name_ar: item.name_ar,
        quantity: item.quantity,
        unit_price: item.price,
        total_price: item.price * item.quantity,
      }));

      const { error: itemsError } = await supabase
        .from('order_items')
        .insert(orderItems);

      if (itemsError) throw itemsError;

      // ── Send confirmation email ──
      try {
        await supabase.functions.invoke('send-order-email', {
          body: {
            order_id: orderData.id,
            customer_name: customerName.trim(),
            customer_phone: customerPhone.trim(),
            customer_address: customerAddress.trim(),
            payment_method: paymentMethod === 'cod' ? 'cash_on_delivery' : 'vodafone_cash',
            items: items.map((item) => ({
              product_name_ar: item.name_ar,
              variant_name_ar: null,
              quantity: item.quantity,
              unit_price: item.price,
              total_price: item.price * item.quantity,
            })),
            subtotal,
            delivery_fee: deliveryFee,
            total,
            order_number: orderData.id.slice(0, 8).toUpperCase(),
          },
        });
      } catch (emailErr) {
        // Don't block the order if email fails — just log it
        console.warn('Failed to send order email:', emailErr);
      }

      // Success
      const shortId = orderData.id.slice(0, 8).toUpperCase();
      setOrderNumber(shortId);
      setOrderFullId(orderData.id);
      setOrderStatus('success');
      clearCart();
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : (isArabic ? 'حدث خطأ، حاول مرة أخرى' : 'Something went wrong, please try again');
      setSubmitError(message);
      setOrderStatus('error');
    }
  };

  // ── Remove file ──
  const handleRemoveFile = () => {
    setPaymentProofFile(null);
    if (formRef.current) {
      const fileInput = formRef.current.querySelector('input[type="file"]') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
    }
  };

  // ── Empty Cart ──
  if (isEmpty && orderStatus !== 'success') {
    return (
      <div className="min-h-screen bg-background-50">
        <Navbar />
        <main className="flex items-center justify-center min-h-[calc(100vh-200px)]">
          <div className="text-center px-4 py-20">
            <div className="w-20 h-20 mx-auto flex items-center justify-center rounded-full bg-background-100 mb-6">
              <i className="ri-shopping-basket-line text-3xl text-foreground-300" />
            </div>
            <h1 className="text-xl md:text-2xl font-heading font-bold text-foreground-950 mb-2">
              {isArabic ? 'سلتك فاضية' : 'Your cart is empty'}
            </h1>
            <p className="text-sm text-foreground-500 font-body max-w-sm mx-auto mb-6">
              {isArabic
                ? 'مافيش حاجة في السلة — ارجع للمنيو واختار أكلتك المفضلة'
                : "Nothing in your cart — head back to the menu and pick your favorites"}
            </p>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 text-background-50 text-sm font-label font-semibold rounded-md hover:bg-primary-600 transition-colors whitespace-nowrap cursor-pointer"
            >
              <i className="ri-arrow-right-line" />
              {isArabic ? 'تصفح المنيو' : 'Browse Menu'}
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // ── Success State ──
  if (orderStatus === 'success') {
    return (
      <div className="min-h-screen bg-background-50">
        <Navbar />
        <main className="flex items-center justify-center min-h-[calc(100vh-200px)]">
          <div className="text-center px-4 py-20 max-w-md mx-auto">
            <div className="w-20 h-20 mx-auto flex items-center justify-center rounded-full bg-primary-100 mb-6">
              <i className="ri-check-line text-3xl text-primary-500" />
            </div>
            <h1 className="text-xl md:text-2xl font-heading font-bold text-foreground-950 mb-2">
              {isArabic ? 'تم استلام طلبك بنجاح!' : 'Order placed successfully!'}
            </h1>
            <p className="text-sm text-foreground-500 font-body mb-2">
              {isArabic
                ? `رقم طلبك هو #${orderNumber}`
                : `Your order number is #${orderNumber}`}
            </p>
            <p className="text-sm text-foreground-500 font-body mb-8">
              {isArabic
                ? 'هنتواصل معاك قريبًا لتأكيد التفاصيل'
                : 'We will contact you shortly to confirm'}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to={`/track/${orderFullId}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 text-background-50 text-sm font-label font-semibold rounded-md hover:bg-primary-600 transition-colors whitespace-nowrap cursor-pointer"
              >
                <i className="ri-truck-line" />
                {isArabic ? 'تتبع الطلب' : 'Track Order'}
              </Link>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 px-6 py-3 bg-background-100 text-foreground-900 text-sm font-label font-semibold rounded-md hover:bg-background-200 transition-colors whitespace-nowrap cursor-pointer"
              >
                <i className="ri-restaurant-line" />
                {isArabic ? 'طلب جديد' : 'New Order'}
              </Link>
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-6 py-3 bg-background-100 text-foreground-900 text-sm font-label font-semibold rounded-md hover:bg-background-200 transition-colors whitespace-nowrap cursor-pointer"
              >
                <i className="ri-home-4-line" />
                {isArabic ? 'الرئيسية' : 'Home'}
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // ── Main Checkout ──
  return (
    <div className="min-h-screen bg-background-100">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Page Header */}
        <div className="mb-8">
          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-sm text-foreground-500 hover:text-foreground-700 font-body transition-colors mb-4"
          >
            <i className="ri-arrow-right-line" />
            {isArabic ? 'العودة للمنيو' : 'Back to Menu'}
          </Link>
          <h1 className="text-2xl md:text-3xl font-heading font-bold text-foreground-950">
            {isArabic ? 'إتمام الطلب' : 'Checkout'}
          </h1>
        </div>

        {/* Error Banner */}
        {submitError && (
          <div className="mb-6 p-4 bg-accent-50 border border-accent-200 rounded-lg flex items-start gap-3">
            <span className="w-5 h-5 flex items-center justify-center flex-shrink-0 text-accent-500 mt-0.5">
              <i className="ri-error-warning-line" />
            </span>
            <div>
              <p className="text-sm font-label font-semibold text-accent-700">
                {isArabic ? 'حصل خطأ' : 'Something went wrong'}
              </p>
              <p className="text-sm text-accent-600 font-body mt-0.5">{submitError}</p>
              <button
                onClick={() => setSubmitError('')}
                className="mt-2 text-sm font-label font-medium text-accent-700 hover:text-accent-800 underline cursor-pointer"
              >
                {isArabic ? 'حاول مرة أخرى' : 'Try again'}
              </button>
            </div>
          </div>
        )}

        <form ref={formRef} onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
            {/* ── Left: Delivery & Payment ── */}
            <div className="lg:col-span-3 space-y-6">
              {/* Delivery Details */}
              <div className="bg-background-50 rounded-lg border border-background-200/70 p-5 md:p-6">
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-10 h-10 flex items-center justify-center rounded-full bg-primary-100 text-primary-500">
                    <i className="ri-map-pin-user-line text-lg" />
                  </span>
                  <h2 className="text-lg font-heading font-bold text-foreground-950">
                    {isArabic ? 'بيانات التوصيل' : 'Delivery Details'}
                  </h2>
                </div>

                <div className="space-y-4">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="customerName" className="block text-sm font-label font-medium text-foreground-700 mb-1.5">
                      {isArabic ? 'الاسم الكامل' : 'Full Name'} <span className="text-accent-500">*</span>
                    </label>
                    <input
                      id="customerName"
                      type="text"
                      value={customerName}
                      onChange={(e) => { setCustomerName(e.target.value); setErrors((prev) => ({ ...prev, customer_name: undefined })); }}
                      className={`w-full px-4 py-2.5 bg-background-50 border rounded-md text-sm font-body text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:ring-2 transition-all ${
                        errors.customer_name
                          ? 'border-accent-400 focus:ring-accent-100'
                          : 'border-background-300 focus:border-primary-400 focus:ring-primary-100'
                      }`}
                      placeholder={isArabic ? 'محمد أحمد' : 'Mohamed Ahmed'}
                    />
                    {errors.customer_name && (
                      <p className="mt-1 text-xs text-accent-500 font-body">{errors.customer_name}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="customerPhone" className="block text-sm font-label font-medium text-foreground-700 mb-1.5">
                      {isArabic ? 'رقم الهاتف' : 'Phone Number'} <span className="text-accent-500">*</span>
                    </label>
                    <div className={`flex items-center border rounded-md overflow-hidden transition-all focus-within:ring-2 ${
                      errors.customer_phone
                        ? 'border-accent-400 focus-within:ring-accent-100'
                        : 'border-background-300 focus-within:border-primary-400 focus-within:ring-primary-100'
                    }`}>
                      <span className="px-3 py-2.5 bg-background-100 text-sm font-body text-foreground-500 border-r border-background-300 whitespace-nowrap">
                        +20
                      </span>
                      <input
                        id="customerPhone"
                        type="tel"
                        value={customerPhone}
                        onChange={(e) => { setCustomerPhone(e.target.value.replace(/[^0-9]/g, '')); setErrors((prev) => ({ ...prev, customer_phone: undefined })); }}
                        className="flex-1 px-4 py-2.5 bg-background-50 text-sm font-body text-foreground-900 placeholder:text-foreground-400 focus:outline-none"
                        placeholder="01001234567"
                        maxLength={11}
                        dir="ltr"
                      />
                    </div>
                    {errors.customer_phone && (
                      <p className="mt-1 text-xs text-accent-500 font-body">{errors.customer_phone}</p>
                    )}
                  </div>

                  {/* Address */}
                  <div>
                    <label htmlFor="customerAddress" className="block text-sm font-label font-medium text-foreground-700 mb-1.5">
                      {isArabic ? 'العنوان' : 'Address'} <span className="text-accent-500">*</span>
                    </label>
                    <input
                      id="customerAddress"
                      type="text"
                      value={customerAddress}
                      onChange={(e) => { setCustomerAddress(e.target.value); setErrors((prev) => ({ ...prev, customer_address: undefined })); }}
                      className={`w-full px-4 py-2.5 bg-background-50 border rounded-md text-sm font-body text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:ring-2 transition-all ${
                        errors.customer_address
                          ? 'border-accent-400 focus:ring-accent-100'
                          : 'border-background-300 focus:border-primary-400 focus:ring-primary-100'
                      }`}
                      placeholder={isArabic ? 'شارع الكورنيش، قنا' : 'Corniche St., Qena'}
                    />
                    {errors.customer_address && (
                      <p className="mt-1 text-xs text-accent-500 font-body">{errors.customer_address}</p>
                    )}
                  </div>

                  {/* Delivery Notes */}
                  <div>
                    <label htmlFor="deliveryNotes" className="block text-sm font-label font-medium text-foreground-700 mb-1.5">
                      {isArabic ? 'ملاحظات التوصيل' : 'Delivery Notes'}
                    </label>
                    <input
                      id="deliveryNotes"
                      type="text"
                      value={deliveryNotes}
                      onChange={(e) => setDeliveryNotes(e.target.value)}
                      className="w-full px-4 py-2.5 bg-background-50 border border-background-300 rounded-md text-sm font-body text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
                      placeholder={isArabic ? 'مثلاً: الدور التالت، جنب المسجد...' : 'e.g. 3rd floor, next to the mosque...'}
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-background-50 rounded-lg border border-background-200/70 p-5 md:p-6">
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-10 h-10 flex items-center justify-center rounded-full bg-secondary-100 text-secondary-600">
                    <i className="ri-bank-card-line text-lg" />
                  </span>
                  <h2 className="text-lg font-heading font-bold text-foreground-950">
                    {isArabic ? 'طريقة الدفع' : 'Payment Method'}
                  </h2>
                </div>

                <div className="space-y-3">
                  {/* Cash on Delivery */}
                  <label
                    className={`flex items-start gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      paymentMethod === 'cod'
                        ? 'border-primary-400 bg-primary-50/50'
                        : 'border-background-200 hover:border-background-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="mt-0.5 w-4 h-4 text-primary-500 accent-primary-500 cursor-pointer"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 flex items-center justify-center rounded-full bg-primary-100 text-primary-500 flex-shrink-0">
                          <i className="ri-money-dollar-circle-line" />
                        </span>
                        <span className="text-sm font-label font-semibold text-foreground-900">
                          {isArabic ? 'كاش عند الاستلام' : 'Cash on Delivery'}
                        </span>
                      </div>
                      <p className="text-xs text-foreground-500 font-body mt-1 mr-10">
                        {isArabic
                          ? 'ادفع لما الطلب يوصل لعندك'
                          : 'Pay when your order arrives'}
                      </p>
                    </div>
                  </label>

                  {/* Vodafone Cash */}
                  <label
                    className={`flex items-start gap-4 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      paymentMethod === 'vodafone_cash'
                        ? 'border-primary-400 bg-primary-50/50'
                        : 'border-background-200 hover:border-background-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="vodafone_cash"
                      checked={paymentMethod === 'vodafone_cash'}
                      onChange={() => setPaymentMethod('vodafone_cash')}
                      className="mt-0.5 w-4 h-4 text-primary-500 accent-primary-500 cursor-pointer"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 flex items-center justify-center rounded-full bg-accent-100 text-accent-500 flex-shrink-0">
                          <i className="ri-smartphone-line" />
                        </span>
                        <span className="text-sm font-label font-semibold text-foreground-900">
                          {isArabic ? 'فودافون كاش' : 'Vodafone Cash'}
                        </span>
                      </div>
                      <p className="text-xs text-foreground-500 font-body mt-1 mr-10">
                        {isArabic
                          ? 'حول الفلوس على الرقم: 0100 123 4567'
                          : 'Transfer to: 0100 123 4567'}
                      </p>

                      {/* Payment Proof Upload */}
                      {paymentMethod === 'vodafone_cash' && (
                        <div className="mt-3 mr-10">
                          {!paymentProofFile ? (
                            <label className="flex items-center gap-2 px-3 py-2 bg-background-100 border border-dashed border-background-300 rounded-md cursor-pointer hover:border-primary-300 hover:bg-primary-50/30 transition-colors">
                              <i className="ri-upload-cloud-2-line text-foreground-400" />
                              <span className="text-xs font-body text-foreground-500">
                                {isArabic ? 'ارفع صورة إثبات التحويل' : 'Upload Payment Proof'}
                              </span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                  const file = e.target.files?.[0] ?? null;
                                  setPaymentProofFile(file);
                                }}
                                className="hidden"
                              />
                            </label>
                          ) : (
                            <div className="flex items-center gap-3 p-2 bg-background-100 rounded-md">
                              <span className="text-xs font-body text-foreground-700 truncate max-w-[160px]">
                                {paymentProofFile.name}
                              </span>
                              <span className="text-xs text-primary-500 font-label font-medium whitespace-nowrap">
                                {isArabic ? 'تم الرفع' : 'Uploaded'}
                              </span>
                              <button
                                type="button"
                                onClick={handleRemoveFile}
                                className="w-6 h-6 flex items-center justify-center rounded-full text-foreground-400 hover:text-accent-500 hover:bg-accent-50 transition-colors cursor-pointer flex-shrink-0"
                              >
                                <i className="ri-close-line text-sm" />
                              </button>
                            </div>
                          )}
                          <p className="text-xs text-foreground-400 font-body mt-1">
                            {isArabic ? 'صورة من إشعار التحويل (اختياري)' : 'Screenshot of the transfer confirmation (optional)'}
                          </p>
                        </div>
                      )}
                    </div>
                  </label>
                </div>
              </div>

              {/* Place Order Button (mobile only) */}
              <button
                type="submit"
                disabled={orderStatus === 'submitting'}
                className="w-full lg:hidden py-3.5 bg-primary-500 text-background-50 text-sm font-label font-semibold rounded-md hover:bg-primary-600 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 whitespace-nowrap cursor-pointer"
              >
                {orderStatus === 'submitting' ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-background-50/30 border-t-background-50 rounded-full animate-spin" />
                    {isArabic ? 'جارِ تأكيد الطلب...' : 'Placing Order...'}
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <i className="ri-check-double-line" />
                    {isArabic ? 'تأكيد الطلب' : 'Place Order'} — {total} {isArabic ? 'ج' : 'EGP'}
                  </span>
                )}
              </button>
            </div>

            {/* ── Right: Order Summary ── */}
            <div className="lg:col-span-2">
              <div className="lg:sticky lg:top-[88px] space-y-6">
                <OrderSummary />

                {/* Place Order Button (desktop only) */}
                <button
                  type="submit"
                  disabled={orderStatus === 'submitting'}
                  className="hidden lg:block w-full py-3.5 bg-primary-500 text-background-50 text-sm font-label font-semibold rounded-md hover:bg-primary-600 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 whitespace-nowrap cursor-pointer"
                >
                  {orderStatus === 'submitting' ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-background-50/30 border-t-background-50 rounded-full animate-spin" />
                      {isArabic ? 'جارِ تأكيد الطلب...' : 'Placing Order...'}
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <i className="ri-check-double-line" />
                      {isArabic ? 'تأكيد الطلب' : 'Place Order'} — {total} {isArabic ? 'ج' : 'EGP'}
                    </span>
                  )}
                </button>

                {/* Trust badges */}
                <div className="hidden lg:flex items-center justify-center gap-4 text-xs text-foreground-400 font-body">
                  <span className="flex items-center gap-1">
                    <i className="ri-shield-check-line" />
                    {isArabic ? 'دفع آمن' : 'Secure payment'}
                  </span>
                  <span className="flex items-center gap-1">
                    <i className="ri-truck-line" />
                    {isArabic ? 'توصيل سريع' : 'Fast delivery'}
                  </span>
                  <span className="flex items-center gap-1">
                    <i className="ri-customer-service-2-line" />
                    {isArabic ? 'دعم 24/7' : '24/7 support'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
}