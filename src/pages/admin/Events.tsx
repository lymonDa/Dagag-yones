import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import Modal from '@/components/base/Modal';

interface AppEvent {
  id: string;
  title_ar: string;
  title_en: string;
  description_ar: string;
  event_date: string;
  location_ar: string;
  max_participants: number;
  current_participants: number;
  is_active: boolean;
}

const EMPTY_FORM = {
  title_ar: '',
  title_en: '',
  description_ar: '',
  description_en: '',
  event_date: '',
  location_ar: '',
  location_en: '',
  max_participants: '',
  is_active: true,
};

export default function AdminEvents() {
  const [events, setEvents] = useState<AppEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<AppEvent | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchEvents = async () => {
    setLoading(true);
    setError('');
    try {
      const { data, error: dbErr } = await supabase
        .from('events')
        .select('*')
        .order('event_date', { ascending: true });

      if (dbErr) throw dbErr;
      setEvents((data as AppEvent[]) || []);
    } catch (err: any) {
      setError(err?.message || '');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchEvents(); }, []);

  const toggleActive = async (event: AppEvent) => {
    const { error: dbErr } = await supabase
      .from('events')
      .update({ is_active: !event.is_active })
      .eq('id', event.id);

    if (!dbErr) {
      setEvents((prev) => prev.map((e) => (e.id === event.id ? { ...e, is_active: !e.is_active } : e)));
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    const { error: dbErr } = await supabase.from('events').delete().eq('id', deleteTarget.id);
    setDeleting(false);
    if (!dbErr) {
      setEvents((prev) => prev.filter((e) => e.id !== deleteTarget.id));
      setSuccessMsg('تم حذف الفعالية بنجاح');
    }
    setDeleteTarget(null);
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
      setFormError('عنوان الفعالية بالعربي والإنجليزي مطلوب');
      return;
    }
    if (!form.event_date) {
      setFormError('تاريخ الفعالية مطلوب');
      return;
    }

    setSubmitting(true);
    const { error: dbErr } = await supabase.from('events').insert({
      title_ar: form.title_ar.trim(),
      title_en: form.title_en.trim(),
      description_ar: form.description_ar.trim() || null,
      description_en: form.description_en.trim() || null,
      event_date: new Date(form.event_date).toISOString(),
      location_ar: form.location_ar.trim() || null,
      location_en: form.location_en.trim() || null,
      max_participants: form.max_participants ? Number(form.max_participants) : null,
      current_participants: 0,
      is_active: form.is_active,
    });

    setSubmitting(false);

    if (dbErr) {
      setFormError(dbErr.message || 'حدث خطأ أثناء الإضافة');
      return;
    }

    setSuccessMsg('تمت إضافة الفعالية بنجاح!');
    setModalOpen(false);
    fetchEvents();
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
        <h2 className="text-sm font-heading font-bold text-foreground-950">{events.length} فعالية</h2>
        <div className="flex items-center gap-3">
          {error && <span className="text-xs text-accent-500">{error}</span>}
          <button
            onClick={openAddModal}
            className="flex items-center gap-1.5 px-3 py-2 rounded-md bg-primary-500 text-background-50 text-xs font-label font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
          >
            <i className="ri-add-line" />
            إضافة فعالية
          </button>
        </div>
      </div>

      {events.length === 0 ? (
        <div className="bg-background-50 rounded-lg border border-background-200/70 p-12 text-center">
          <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-background-100 mb-3">
            <i className="ri-calendar-event-line text-xl text-foreground-400" />
          </div>
          <p className="text-sm text-foreground-500 font-body">لا توجد فعاليات</p>
        </div>
      ) : (
        <div className="bg-background-50 rounded-lg border border-background-200/70 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-background-200/70 bg-background-100">
                  <th className="text-right px-4 py-3 text-xs font-label font-semibold text-foreground-500">العنوان</th>
                  <th className="text-right px-4 py-3 text-xs font-label font-semibold text-foreground-500">التاريخ</th>
                  <th className="text-right px-4 py-3 text-xs font-label font-semibold text-foreground-500">المكان</th>
                  <th className="text-right px-4 py-3 text-xs font-label font-semibold text-foreground-500">المسجلين</th>
                  <th className="text-right px-4 py-3 text-xs font-label font-semibold text-foreground-500">الحالة</th>
                  <th className="text-right px-4 py-3 text-xs font-label font-semibold text-foreground-500">إجراء</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => {
                  const isPast = new Date(event.event_date) < new Date();
                  return (
                    <tr key={event.id} className="border-b border-background-100 hover:bg-background-50/50 transition-colors">
                      <td className="px-4 py-3 font-heading font-semibold text-foreground-900">{event.title_ar}</td>
                      <td className="px-4 py-3 text-foreground-600 font-body">{new Date(event.event_date).toLocaleDateString('ar-EG')}</td>
                      <td className="px-4 py-3 text-xs text-foreground-500 font-body">{event.location_ar || '—'}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-heading font-bold text-foreground-950">{event.current_participants}/{event.max_participants || '∞'}</span>
                          {event.max_participants > 0 && (
                            <div className="w-16 h-1.5 bg-background-200 rounded-full overflow-hidden">
                              <div className="h-full bg-primary-500 rounded-full" style={{ width: `${Math.min((event.current_participants / event.max_participants) * 100, 100)}%` }} />
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-label font-semibold ${
                          isPast ? 'bg-foreground-100 text-foreground-500' : (event.is_active ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700')
                        }`}>
                          {isPast ? 'منتهية' : (event.is_active ? 'نشط' : 'مخفي')}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          {!isPast && (
                            <button
                              onClick={() => toggleActive(event)}
                              className="px-2.5 py-1 rounded text-xs font-label font-medium bg-secondary-100 text-secondary-600 hover:bg-secondary-200 transition-colors cursor-pointer whitespace-nowrap"
                            >
                              {event.is_active ? 'إخفاء' : 'إظهار'}
                            </button>
                          )}
                          <button
                            onClick={() => setDeleteTarget(event)}
                            className="w-7 h-7 flex items-center justify-center rounded text-xs text-foreground-400 hover:text-accent-500 hover:bg-accent-50 transition-colors cursor-pointer"
                            title="حذف"
                          >
                            <i className="ri-delete-bin-line" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Event Modal */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="إضافة فعالية جديدة">
        <form onSubmit={handleSubmit} className="space-y-4" data-readdy-form="">
          {formError && (
            <div className="px-4 py-2.5 bg-accent-50 border border-accent-200 rounded-md text-sm font-body text-accent-600">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">العنوان بالعربي *</label>
              <input type="text" name="title_ar" value={form.title_ar} onChange={handleChange} className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400" placeholder="ليلة الشواء" />
            </div>
            <div>
              <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">العنوان بالإنجليزي *</label>
              <input type="text" name="title_en" value={form.title_en} onChange={handleChange} className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400" placeholder="Grill Night" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">التاريخ والوقت *</label>
            <input type="datetime-local" name="event_date" value={form.event_date} onChange={handleChange} className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400 cursor-pointer" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">المكان بالعربي</label>
              <input type="text" name="location_ar" value={form.location_ar} onChange={handleChange} className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400" placeholder="الفرع الرئيسي" />
            </div>
            <div>
              <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">المكان بالإنجليزي</label>
              <input type="text" name="location_en" value={form.location_en} onChange={handleChange} className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400" placeholder="Main Branch" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">الحد الأقصى للمشاركين</label>
            <input type="number" name="max_participants" value={form.max_participants} onChange={handleChange} min="1" className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400" placeholder="اتركه فارغاً لو مفتوح" />
          </div>

          <div>
            <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">وصف بالعربي</label>
            <textarea name="description_ar" value={form.description_ar} onChange={handleChange} maxLength={500} rows={2} className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400 resize-none" placeholder="تفاصيل الفعالية..." />
          </div>

          <div>
            <label className="block text-xs font-label font-semibold text-foreground-700 mb-1.5">وصف بالإنجليزي</label>
            <textarea name="description_en" value={form.description_en} onChange={handleChange} maxLength={500} rows={2} className="w-full px-3 py-2 rounded-md border border-background-200 bg-background-50 text-sm font-body text-foreground-950 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-primary-400 resize-none" placeholder="Event details..." />
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" name="is_active" checked={form.is_active} onChange={(e) => setForm((prev) => ({ ...prev, is_active: e.target.checked }))} className="w-4 h-4 rounded border-background-300 text-primary-500 focus:ring-primary-400 cursor-pointer" />
            <span className="text-sm font-body text-foreground-700">نشطة فوراً</span>
          </label>

          <div style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}>
            <input type="text" name="company_alt" tabIndex={-1} autoComplete="off" aria-hidden="true" readOnly />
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
                  إضافة الفعالية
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

      {/* Delete Confirmation Modal */}
      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="تأكيد الحذف">
        <div className="space-y-4">
          <p className="text-sm font-body text-foreground-700">
            هل أنت متأكد من حذف فعالية "{deleteTarget?.title_ar}"؟ هذا الإجراء لا يمكن التراجع عنه.
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="flex items-center gap-1.5 px-4 py-2 rounded-md bg-accent-500 text-background-50 text-sm font-label font-medium hover:bg-accent-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
            >
              {deleting ? (
                <>
                  <div className="w-4 h-4 border-2 border-background-50 border-t-transparent rounded-full animate-spin" />
                  جاري الحذف...
                </>
              ) : (
                <>
                  <i className="ri-delete-bin-line" />
                  نعم، احذف
                </>
              )}
            </button>
            <button
              onClick={() => setDeleteTarget(null)}
              className="px-4 py-2 rounded-md border border-background-200 text-sm font-label font-medium text-foreground-600 hover:bg-background-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              إلغاء
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}