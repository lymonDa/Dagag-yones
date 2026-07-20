import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';

interface OrderItem {
  id: string;
  product_name_ar: string;
  variant_name_ar: string | null;
  quantity: number;
  unit_price: number;
  total_price: number;
}

interface Order {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  delivery_notes: string | null;
  status: string;
  payment_method: string;
  payment_proof_url: string | null;
  subtotal: number;
  delivery_fee: number;
  total: number;
  created_at: string;
}

interface ReceiptModalProps {
  orderId: string;
  onClose: () => void;
}

const paymentMethodLabels: Record<string, string> = {
  cash_on_delivery: 'كاش عند الاستلام',
  vodafone_cash: 'فودافون كاش',
};

function generatePrintHtml(order: Order, items: OrderItem[]): string {
  const dateStr = new Date(order.created_at).toLocaleDateString('ar-EG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const itemsRows = items
    .map(
      (item) => `
    <tr>
      <td class="item-name">
        ${item.product_name_ar}
        ${item.variant_name_ar ? `<span class="variant">${item.variant_name_ar}</span>` : ''}
      </td>
      <td class="center">&times;${item.quantity}</td>
      <td class="center">${item.unit_price} ج</td>
      <td class="center bold">${item.total_price} ج</td>
    </tr>`
    )
    .join('');

  return `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
<meta charset="UTF-8">
<title>إيصال طلب - ${order.id.slice(0, 8)}</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    font-family: 'Cairo', 'Tajawal', sans-serif;
    color: #1a1a1a;
    background: #fff;
    padding: 32px 24px;
    max-width: 210mm;
    margin: 0 auto;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .header { text-align: center; margin-bottom: 20px; }
  .header h1 { font-size: 22px; font-weight: 700; color: #111; }
  .header .sub { font-size: 12px; color: #777; margin-top: 2px; }
  .header .divider { width: 60px; height: 1px; background: #ddd; margin: 12px auto; }
  .header .receipt-label { font-size: 11px; color: #999; }

  .info-box {
    border-top: 1px dashed #ddd;
    border-bottom: 1px dashed #ddd;
    padding: 12px 0;
    margin-bottom: 14px;
  }
  .info-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    font-size: 14px;
    margin-bottom: 5px;
    gap: 16px;
  }
  .info-row:last-child { margin-bottom: 0; }
  .info-label { color: #888; white-space: nowrap; flex-shrink: 0; }
  .info-value { font-weight: 600; color: #222; text-align: left; }

  .customer-section { margin-bottom: 16px; }
  .customer-section .info-row { margin-bottom: 5px; }

  .items-section {
    border-top: 1px dashed #ddd;
    padding-top: 12px;
    margin-bottom: 12px;
  }

  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  thead th {
    border-bottom: 1px solid #ddd;
    padding: 8px 4px;
    font-size: 11px;
    font-weight: 700;
    color: #999;
    text-align: right;
  }
  thead th.center { text-align: center; }
  tbody td {
    padding: 9px 4px;
    border-bottom: 1px solid #f3f3f3;
    color: #222;
    font-size: 13px;
  }
  tbody td.center { text-align: center; }
  tbody td.bold { font-weight: 700; }
  .item-name { font-size: 13px; line-height: 1.4; }
  .variant { display: block; font-size: 10px; color: #aaa; font-weight: 400; }

  .totals-section { border-top: 1px dashed #ddd; padding-top: 12px; }
  .total-row { display: flex; justify-content: space-between; font-size: 14px; margin-bottom: 5px; }
  .total-row.final {
    border-top: 1px solid #ddd;
    padding-top: 8px;
    margin-top: 6px;
    font-size: 18px;
    font-weight: 700;
  }
  .total-label { color: #888; }
  .total-value { color: #222; font-family: monospace; }
  .total-row.final .total-label,
  .total-row.final .total-value { color: #111; }

  .footer {
    text-align: center;
    margin-top: 24px;
    padding-top: 14px;
    border-top: 1px dashed #ddd;
    font-size: 12px;
    color: #999;
  }
  .footer .small { font-size: 10px; color: #bbb; margin-top: 3px; }

  @media print {
    body { padding: 16px; }
    @page { size: A4; margin: 10mm; }
  }
</style>
</head>
<body>

<div class="header">
  <h1>مطعم دجاج يونس</h1>
  <div class="sub">Dagag Younes Restaurant</div>
  <div class="divider"></div>
  <div class="receipt-label">إيصال طلب - Order Receipt</div>
</div>

<div class="info-box">
  <div class="info-row">
    <span class="info-label">رقم الطلب:</span>
    <span class="info-value" style="font-family:monospace;font-size:12px;">#${order.id.slice(0, 8)}</span>
  </div>
  <div class="info-row">
    <span class="info-label">التاريخ:</span>
    <span class="info-value" style="font-size:12px;">${dateStr}</span>
  </div>
  <div class="info-row">
    <span class="info-label">طريقة الدفع:</span>
    <span class="info-value" style="font-size:12px;">${paymentMethodLabels[order.payment_method] || order.payment_method}</span>
  </div>
</div>

<div class="customer-section">
  <div class="info-row">
    <span class="info-label">العميل:</span>
    <span class="info-value">${order.customer_name}</span>
  </div>
  <div class="info-row">
    <span class="info-label">الهاتف:</span>
    <span class="info-value" style="direction:ltr;font-size:12px;">${order.customer_phone}</span>
  </div>
  ${order.customer_address ? `
  <div class="info-row">
    <span class="info-label">العنوان:</span>
    <span class="info-value" style="font-size:12px;">${order.customer_address}</span>
  </div>` : ''}
  ${order.delivery_notes ? `
  <div class="info-row">
    <span class="info-label">ملاحظات:</span>
    <span class="info-value" style="font-size:12px;font-style:italic;color:#777;">${order.delivery_notes}</span>
  </div>` : ''}
</div>

<div class="items-section">
  <table>
    <thead>
      <tr>
        <th>الصنف</th>
        <th class="center">الكمية</th>
        <th class="center">السعر</th>
        <th class="center">الإجمالي</th>
      </tr>
    </thead>
    <tbody>
      ${itemsRows}
    </tbody>
  </table>
</div>

<div class="totals-section">
  <div class="total-row">
    <span class="total-label">المجموع الفرعي:</span>
    <span class="total-value">${order.subtotal} ج</span>
  </div>
  <div class="total-row">
    <span class="total-label">رسوم التوصيل:</span>
    <span class="total-value">${order.delivery_fee} ج</span>
  </div>
  <div class="total-row final">
    <span class="total-label">الإجمالي:</span>
    <span class="total-value">${order.total} ج</span>
  </div>
</div>

${order.payment_method === 'vodafone_cash' && order.payment_proof_url ? `
<div class="proof-section">
  <div class="proof-label">صورة إثبات التحويل (فودافون كاش)</div>
  <div class="proof-note">الصورة مرفوعة في النظام — الرابط: ${order.payment_proof_url}</div>
</div>` : ''}

<div class="footer">
  شكراً لزيارتكم - نشرفكم دائماً
  <div class="small">Thank you for your visit!</div>
</div>

<script>
  window.onload = function() {
    // Small delay to ensure fonts are loaded before print
    setTimeout(function() { window.print(); }, 600);
  };
</script>
</body>
</html>`;
}

export default function ReceiptModal({ orderId, onClose }: ReceiptModalProps) {
  const [order, setOrder] = useState<Order | null>(null);
  const [items, setItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [proofImageUrl, setProofImageUrl] = useState<string | null>(null);
  const [proofImageError, setProofImageError] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [confirmSuccess, setConfirmSuccess] = useState(false);
  const [confirmError, setConfirmError] = useState('');

  useEffect(() => {
    loadOrderData();
  }, [orderId]);

  const loadOrderData = async () => {
    setLoading(true);
    setError('');
    setProofImageUrl(null);
    setProofImageError(false);

    try {
      const { data: orderData, error: orderErr } = await supabase
        .from('orders')
        .select('*')
        .eq('id', orderId)
        .single();

      if (orderErr) throw orderErr;

      const { data: itemsData, error: itemsErr } = await supabase
        .from('order_items')
        .select('*')
        .eq('order_id', orderId);

      if (itemsErr) throw itemsErr;

      const loadedOrder = orderData as Order;
      setOrder(loadedOrder);
      setItems((itemsData as OrderItem[]) || []);

      // Try to get a signed URL for the payment proof image
      if (loadedOrder.payment_proof_url) {
        // Extract filename from URL
        const urlObj = new URL(loadedOrder.payment_proof_url);
        const pathParts = urlObj.pathname.split('/');
        const fileName = pathParts[pathParts.length - 1];

        if (fileName) {
          const { data: signedData, error: signedErr } = await supabase
            .storage
            .from('payment-proofs')
            .createSignedUrl(fileName, 600); // 10 minutes

          if (!signedErr && signedData?.signedUrl) {
            setProofImageUrl(signedData.signedUrl);
          } else {
            // Fallback: try public URL
            const { data: publicData } = supabase
              .storage
              .from('payment-proofs')
              .getPublicUrl(fileName);
            setProofImageUrl(publicData?.publicUrl || loadedOrder.payment_proof_url);
          }
        }
      }
    } catch (err: any) {
      setError(err?.message || 'فشل تحميل بيانات الطلب');
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = useCallback(() => {
    if (!order) return;

    const html = generatePrintHtml(order, items);

    const printWindow = window.open('', '_blank', 'width=800,height=600');
    if (!printWindow) {
      alert('الرجاء السماح بالنوافذ المنبثقة للطباعة.');
      return;
    }

    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.focus();
  }, [order, items]);

  const handleConfirmPayment = async () => {
    if (!order) return;
    setConfirming(true);
    setConfirmError('');
    try {
      const { error: dbErr } = await supabase
        .from('orders')
        .update({
          status: 'confirmed',
          payment_status: 'confirmed',
          updated_at: new Date().toISOString(),
        })
        .eq('id', order.id);

      if (dbErr) throw dbErr;

      setOrder((prev) => prev ? { ...prev, status: 'confirmed', payment_method: prev.payment_method } : prev);
      setConfirmSuccess(true);
      setTimeout(() => setConfirmSuccess(false), 3000);
    } catch (err: any) {
      setConfirmError(err?.message || 'فشل تأكيد الدفع، حاول مرة أخرى');
      console.error('Failed to confirm payment:', err);
    } finally {
      setConfirming(false);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center">
        <div className="absolute inset-0 bg-foreground-950/50 backdrop-blur-sm" onClick={onClose} />
        <div className="relative bg-background-50 rounded-xl p-8 shadow-xl">
          <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center">
        <div className="absolute inset-0 bg-foreground-950/50 backdrop-blur-sm" onClick={onClose} />
        <div className="relative bg-background-50 rounded-xl p-8 shadow-xl max-w-sm w-full mx-4 text-center">
          <i className="ri-error-warning-line text-4xl text-accent-500" />
          <p className="mt-3 text-foreground-700 font-body">{error || 'الطلب غير موجود'}</p>
          <button
            onClick={onClose}
            className="mt-4 px-5 py-2 bg-primary-500 text-background-50 rounded-md text-sm font-label font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
          >
            إغلاق
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto py-8">
      <div className="absolute inset-0 bg-foreground-950/50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-background-50 rounded-xl shadow-xl w-full max-w-lg mx-4 my-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-background-200/70">
          <h2 className="text-base font-heading font-bold text-foreground-950">معاينة الإيصال</h2>
          <div className="flex items-center gap-2">
            {/* Confirm Payment Button — only for Vodafone Cash awaiting_payment */}
            {order.payment_method === 'vodafone_cash' && order.status === 'awaiting_payment' && (
              <div className="flex flex-col items-end gap-1.5">
                <button
                  onClick={handleConfirmPayment}
                  disabled={confirming}
                  className="flex items-center gap-1.5 px-3.5 py-2 bg-accent-50 text-accent-700 border border-accent-200 rounded-md text-sm font-label font-medium hover:bg-accent-100 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {confirming ? (
                    <span className="w-4 h-4 border-2 border-accent-500 border-t-transparent rounded-full animate-spin" />
                  ) : confirmSuccess ? (
                    <i className="ri-check-double-line text-green-600" />
                  ) : (
                    <i className="ri-shield-check-line" />
                  )}
                  {confirming ? 'جارِ التأكيد...' : confirmSuccess ? 'تم التأكيد ✓' : 'تأكيد الدفع'}
                </button>
                {confirmError && (
                  <p className="text-xs text-accent-500 font-body">{confirmError}</p>
                )}
              </div>
            )}
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-primary-500 text-background-50 rounded-md text-sm font-label font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
            >
              <i className="ri-printer-line" />
              طباعة
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-md text-foreground-400 hover:text-foreground-600 hover:bg-background-100 transition-colors cursor-pointer"
            >
              <i className="ri-close-line text-lg" />
            </button>
          </div>
        </div>

        {/* Receipt Preview — visual only, styled with Tailwind */}
        <div className="p-5 max-h-[70vh] overflow-y-auto">
          <div className="bg-white p-6 rounded-lg border border-background-200/70">
            {/* Header */}
            <div className="text-center mb-4">
              <h3 className="text-xl font-heading font-bold text-foreground-950">مطعم دجاج يونس</h3>
              <p className="text-xs text-foreground-500 font-body mt-0.5">Dagag Younes Restaurant</p>
              <div className="w-16 h-px bg-background-300 mx-auto my-3" />
              <p className="text-xs text-foreground-500 font-body">إيصال طلب - Order Receipt</p>
            </div>

            {/* Order Info */}
            <div className="border-t border-b border-dashed border-background-200 py-3 mb-3 space-y-1.5">
              <div className="flex justify-between text-sm">
                <span className="text-foreground-500 font-body">رقم الطلب:</span>
                <span className="font-mono font-semibold text-foreground-900 text-xs">#{order.id.slice(0, 8)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-foreground-500 font-body">التاريخ:</span>
                <span className="font-body text-foreground-700 text-xs">
                  {new Date(order.created_at).toLocaleDateString('ar-EG', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-foreground-500 font-body">طريقة الدفع:</span>
                <span className="font-body font-semibold text-foreground-700 text-xs">
                  {paymentMethodLabels[order.payment_method] || order.payment_method}
                </span>
              </div>
            </div>

            {/* Customer Info */}
            <div className="mb-4 space-y-1.5">
              <div className="flex justify-between text-sm">
                <span className="text-foreground-500 font-body">العميل:</span>
                <span className="font-body font-semibold text-foreground-900">{order.customer_name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-foreground-500 font-body">الهاتف:</span>
                <span className="font-body text-foreground-700 text-xs" dir="ltr">{order.customer_phone}</span>
              </div>
              {order.customer_address && (
                <div className="flex justify-between text-sm">
                  <span className="text-foreground-500 font-body whitespace-nowrap">العنوان:</span>
                  <span className="font-body text-foreground-700 text-xs text-left max-w-[60%]">{order.customer_address}</span>
                </div>
              )}
              {order.delivery_notes && (
                <div className="flex justify-between text-sm">
                  <span className="text-foreground-500 font-body whitespace-nowrap">ملاحظات:</span>
                  <span className="font-body text-foreground-600 text-xs italic text-left max-w-[60%]">{order.delivery_notes}</span>
                </div>
              )}
            </div>

            {/* Items Table */}
            <div className="border-t border-dashed border-background-200 pt-3 mb-3">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-background-200">
                    <th className="text-right py-1.5 text-xs font-label font-semibold text-foreground-500">الصنف</th>
                    <th className="text-center py-1.5 text-xs font-label font-semibold text-foreground-500 w-12">الكمية</th>
                    <th className="text-center py-1.5 text-xs font-label font-semibold text-foreground-500 w-20">السعر</th>
                    <th className="text-center py-1.5 text-xs font-label font-semibold text-foreground-500 w-20">الإجمالي</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id} className="border-b border-background-100">
                      <td className="py-2 text-xs font-body text-foreground-800">
                        {item.product_name_ar}
                        {item.variant_name_ar && (
                          <span className="text-foreground-500 text-[10px] block">{item.variant_name_ar}</span>
                        )}
                      </td>
                      <td className="py-2 text-center text-xs font-mono font-semibold text-foreground-700">&times;{item.quantity}</td>
                      <td className="py-2 text-center text-xs font-mono text-foreground-600">{item.unit_price} ج</td>
                      <td className="py-2 text-center text-xs font-mono font-bold text-foreground-900">{item.total_price} ج</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="border-t border-dashed border-background-200 pt-3 space-y-1.5">
              <div className="flex justify-between text-sm">
                <span className="text-foreground-500 font-body">المجموع الفرعي:</span>
                <span className="font-mono text-foreground-700 text-xs">{order.subtotal} ج</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-foreground-500 font-body">رسوم التوصيل:</span>
                <span className="font-mono text-foreground-700 text-xs">{order.delivery_fee} ج</span>
              </div>
              <div className="flex justify-between text-sm border-t border-background-200 pt-1.5">
                <span className="font-heading font-bold text-foreground-950 text-base">الإجمالي:</span>
                <span className="font-mono font-bold text-foreground-950 text-base">{order.total} ج</span>
              </div>
            </div>

            {/* Payment Proof — Vodafone Cash */}
            {order.payment_method === 'vodafone_cash' && order.payment_proof_url && (
              <div className="mt-4 p-3 bg-accent-50/50 rounded-lg border border-accent-200/50">
                <div className="flex items-center gap-2 mb-2">
                  <i className="ri-image-line text-accent-500 text-sm" />
                  <span className="text-xs font-label font-semibold text-accent-700">
                    صورة إثبات التحويل
                  </span>
                </div>

                {!proofImageError && proofImageUrl ? (
                  <a
                    href={proofImageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block cursor-pointer"
                  >
                    <img
                      src={proofImageUrl}
                      alt="صورة تحويل فودافون كاش"
                      className="w-full max-h-64 object-contain rounded-md border border-background-200"
                      onError={() => setProofImageError(true)}
                    />
                  </a>
                ) : (
                  <a
                    href={order.payment_proof_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 p-4 bg-background-100 rounded-md border border-dashed border-background-300 hover:border-primary-300 hover:bg-primary-50/30 transition-colors cursor-pointer"
                  >
                    <i className="ri-external-link-line text-primary-500" />
                    <div className="text-center">
                      <p className="text-sm font-label font-semibold text-primary-700">
                        فتح صورة إثبات التحويل
                      </p>
                      <p className="text-[10px] text-foreground-500 font-body mt-0.5 break-all max-w-[240px]">
                        {order.payment_proof_url}
                      </p>
                    </div>
                  </a>
                )}

                <p className="text-[10px] text-foreground-400 font-body mt-2 text-center">
                  {proofImageError
                    ? 'لم يتمكن النظام من تحميل الصورة — اضغط على اللينك لفتحها'
                    : 'اضغط على الصورة لفتحها بالحجم الكامل'}
                </p>
              </div>
            )}

            {order.payment_method === 'vodafone_cash' && !order.payment_proof_url && (
              <div className="mt-4 p-3 bg-accent-50/50 rounded-lg border border-accent-200/50 text-center">
                <i className="ri-image-add-line text-2xl text-foreground-300 block mb-1" />
                <p className="text-xs text-foreground-500 font-body">
                  لم يتم رفع إثبات تحويل بعد
                </p>
              </div>
            )}

            {/* Footer */}
            <div className="text-center mt-5 pt-3 border-t border-dashed border-background-200">
              <p className="text-xs text-foreground-500 font-body">شكراً لزيارتكم - نشرفكم دائماً</p>
              <p className="text-[10px] text-foreground-400 font-body mt-0.5">Thank you for your visit!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}