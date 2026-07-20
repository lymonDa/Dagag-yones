import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import Modal from '@/components/base/Modal';

interface Offer {
  id: string;
  title_ar: string;
  title_en: string;
  description_ar: string;
  discount_percent: number;
  discount_amount: number;
  start_date: string;
  end_date: string;
  is_active: boolean;
}

const EMPTY_FORM = {
  title_ar: '',
  title_en: '',
  description_ar: '',
  description_en: '',
  discount_percent: '',
  discount_amount: '',
  start_date: '',
  end_date: '',
  is_active: true,
};

export default function AdminOffers() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const fetchOffers = async () => {
    setLoading(true);
    setError('');
    try {
      const { data, error: dbErr } = await supabase
        .from('offers')
        .select('*')
        .order('created_at', { ascending: false });

      if (dbErr) throw dbErr;
      setOffers((data as Offer[]) || []);
    } catch (err: any) {
      setError(err?.message || '');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOffers(); }, []);

  const toggleActive = async (offer: Offer) => {
    const { error: dbErr } = await supabase
      .from('offers')
      .update({ is_active: !offer.is_active })
      .eq('id', offer.id);

    if (!dbErr) {
      setOffers((prev) => prev.map((o) => (o.id === offer.id ? { ...o, is_active: !o.is_active } : o)));
    }
  };

  const openAddModal = () => {
    setForm(EMPTY_FORM);
    setFormError('');
    setSuccessMsg('');
    setModalOpen(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const isCheckbox = type === 'checkbox';
    setForm((prev) => ({
      ...prev,
      [name]: isCheckbox ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSuccessMsg('');

    if (!form.title_ar.trim() || !form.title_en.trim()) {
      setFormError('عنوان العرض بالعربي والإنجليزي مطلوب');
      return;
    }
    if (!form.start_date || !form.end_date) {
      setFormError('تاريخ البداية والنهاية مطلوب');
      return;
    }
    if (new Date(form.end_date) <= new Date(form.start_date)) {
      setFormError('تاريخ النهاية يجب أن يكون بعد تاريخ البداية');
      return;
    }
    const discountPercent = form.discount_percent ? Number(form.discount_percent) : null;
    const discountAmount = form.discount_amount ? Number(form.discount_amount) : null;
    if (!discountPercent && !discountAmount) {
      setFormError('يجب إدخال نسبة الخصم أو قيمة الخصم');
      return;
    }

    setSubmitting(true);
    const { error: dbErr } = await supabase.from('offers').insert({
      title_ar: form.title_ar.trim(),
      title_en: form.title_en.trim(),
      description_ar: form.description_ar.trim() || null,
      description_en: form.description_en.trim() || null,
      discount_percent: discountPercent,
      discount_amount: discountAmount,
      start_date: new Date(form.start_date).toISOString(),
      end_date: new Date(form.end_date).toISOString(),
      is_active: form.is_active,
    });

    setSubmitting(false);

    if (dbErr) {
      setFormError(dbErr.message || 'حدث خطأ أثناء الإضافة');
      return;
    }

    setSuccessMsg('تمت إضافة العرض بنجاح!');
    setModalOpen(false);
    fetchOffers();
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>;
  }

  return (
    <div className="space-y-4">
      {successMsg && (
        <div className="px-4 py-2.5 bg-green-50 border border-green-200 rounded-md text-sm font-body text-green-700 flex items-center gap-2">
          <i className="ri-checkbox-circle-line" />
          {successMsg}
        </div>
      )}

      <div className="flex items-center justify-between">
        <h2 className="text-sm font-heading font-bold text-foreground-950">{offers.length} عرض</h2>
        <div className="flex items-center gap-3">
          {error && <span className="text-xs text-accent-500">{error}</span>}
          <button
            onClick={openAddModal}
            className="flex items-center gap-1.5 px-3 py-2 rounded-md bg-primary-500 text-background-50 text-xs font-label font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
          >
            <i className="ri-add-line" />
            إضافة عرض
          </button>
        </div>
      </div>

      {offers.length === 0 ? (
        <div className="bg-background-50 rounded-lg border border-background-200/70 p-12 text-center">
          <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-background-100 mb-3">
            <i className="ri-gift-line text-xl text-foreground-400" />
          </div>
          <p className="text-sm text-foreground-500 font-body">لا توجد عروض</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {offers.map((offer) => {
            const isExpired = new Date(offer.end_date) < new Date();
            return (
              <div key={offer.id} className="bg-background-50 rounded-lg border border-background-200/70 p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-12 h-12 rounded-full bg-accent-100 flex items-center justify-center text-accent-500">
                    <i className="ri-gift-line text-xl" />
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-label font-semibold ${
                    offer.is_active && !isExpired ? 'bg-green-100 text-green-700' : 'bg-foreground-100 text-foreground-500'
                  }`}>
                    {isExpired ? 'منتهي' : (offer.is_active ? 'نشط' : 'غير نشط')}
                  </span>
                </div>
                <h3 className="text-sm font-heading font-bold text-foreground-950">{offer.title_ar}</h3>
                <p className="text-xs text-foreground-400 font-body mt-0.5">{offer.title_en}</p>
                {offer.description_ar && (
                  <p className="text-xs text-foreground-500 font-body mt-1.5 line-clamp-2">{offer.description_ar}</p>
                )}
                <div className="flex items-center gap-2 mt-3">
                  {offer.discount_percent > 0 && (
                    <span className="text-2xl font-heading font-bold text-accent-600">{offer.discount_percent}%</span>
                  )}
                  {offer.discount_amount > 0 && (
                    <span className="text-2xl font-heading font-bold text-accent-600">{offer.discount_amount} ج</span>
                  )}
                  <span className="text-xs text-foreground-500 font-body">خصم</span>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-background-100">
                  <span className="text-xs text-foreground-400 font-body">
                    {new Date(offer.start_date).toLocaleDateString('ar-EG')} — {new Date(offer.end_date).toLocaleDateString('ar-EG')}
                  </span>
                  {!isExpired && (
                    <button
                      onClick={() => toggleActive(offer)}
                      className="px-2.5 py-1 rounded text-xs font-label font-medium bg-secondary-100 text-secondary-600 hover:bg-secondary-200 transition-colors cursor-pointer"
                    >
                      {offer.is_active ? 'تعطيل' : 'تفعيل'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Offer Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="إضافة عرض جديد">
        <form onSubmit={handleSubmit} className="space-y-4" data-readdy-form="">
          {formError && (
            <div className="px-4 py-2.5 bg-accent-50 border border-accent-200 rounded-md text-sm font-body text-accent-600">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">العنوان بالعربي *</label>
              <input type="text" name="title_ar" value={form.title_ar} onChange={handleChange} className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400" placeholder="عرض الجمعة" />
            </div>
            <div>
              <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">العنوان بالإنجليزي *</label>
              <input type="text" name="title_en" value={form.title_en} onChange={handleChange} className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400" placeholder="Friday Deal" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">وصف بالعربي</label>
            <textarea name="description_ar" value={form.description_ar} onChange={handleChange} maxLength={500} rows={2} className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400 resize-none" placeholder="تفاصيل العرض..." />
          </div>

          <div>
            <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">وصف بالإنجليزي</label>
            <textarea name="description_en" value={form.description_en} onChange={handleChange} maxLength={500} rows={2} className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400 resize-none" placeholder="Offer details..." />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">نسبة الخصم (%)</label>
              <input type="number" name="discount_percent" value={form.discount_percent} onChange={handleChange} min="0" max="100" className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400" placeholder="٢٠" />
            </div>
            <div>
              <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">قيمة الخصم (ج)</label>
              <input type="number" name="discount_amount" value={form.discount_amount} onChange={handleChange} min="0" step="0.01" className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400" placeholder="٥٠" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">تاريخ البداية *</label>
              <input type="date" name="start_date" value={form.start_date} onChange={handleChange} className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400 cursor-pointer" />
            </div>
            <div>
              <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">تاريخ النهاية *</label>
              <input type="date" name="end_date" value={form.end_date} onChange={handleChange} className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400 cursor-pointer" />
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" name="is_active" checked={form.is_active} onChange={(e) => setForm((prev) => ({ ...prev, is_active: e.target.checked }))} className="w-4 h-4 rounded border-background-300 text-primary-500 focus:ring-primary-400 cursor-pointer" />
            <span className="text-sm font-body text-foreground-700">نشط فوراً</span>
          </label>

          <div style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}>
            <input type="text" name="phone_alt" tabIndex={-1} autoComplete="off" aria-hidden="true" readOnly />
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-1.5 px-4 py-2 rounded-md bg-primary-500 text-background-50 text-sm font-label font-medium hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
            >
              {submitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-background-50 border-t-transparent rounded-full animate-spin" />
                  جاري الإضافة...
                </>
              ) : (
                <>
                  <i className="ri-check-line" />
                  إضافة العرض
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-md border border-background-200 text-sm font-label font-medium text-foreground-600 hover:bg-background-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              إلغاء
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}