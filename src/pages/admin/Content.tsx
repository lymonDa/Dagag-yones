import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

interface SiteContent {
  id: string;
  key: string;
  value_ar: string;
  value_en: string;
  section: string;
}

export default function AdminContent() {
  const [items, setItems] = useState<SiteContent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValueAr, setEditValueAr] = useState('');
  const [editValueEn, setEditValueEn] = useState('');

  const fetchContent = async () => {
    setLoading(true);
    try {
      const { data, error: dbErr } = await supabase
        .from('site_content')
        .select('*')
        .order('section', { ascending: true });

      if (dbErr) throw dbErr;
      setItems((data as SiteContent[]) || []);
    } catch (err: any) {
      setError(err?.message || '');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchContent(); }, []);

  const startEdit = (item: SiteContent) => {
    setEditingId(item.id);
    setEditValueAr(item.value_ar || '');
    setEditValueEn(item.value_en || '');
  };

  const saveEdit = async () => {
    if (!editingId) return;
    const { error: dbErr } = await supabase
      .from('site_content')
      .update({ value_ar: editValueAr, value_en: editValueEn })
      .eq('id', editingId);

    if (!dbErr) {
      setItems((prev) =>
        prev.map((i) => (i.id === editingId ? { ...i, value_ar: editValueAr, value_en: editValueEn } : i))
      );
    }
    setEditingId(null);
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>;
  }

  const sections = [...new Set(items.map((i) => i.section))];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-heading font-bold text-foreground-950">{items.length} عنصر</h2>
        {error && <span className="text-xs text-accent-500">{error}</span>}
      </div>

      {items.length === 0 ? (
        <div className="bg-background-50 rounded-lg border border-background-200/70 p-12 text-center">
          <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-background-100 mb-3">
            <i className="ri-pages-line text-xl text-foreground-400" />
          </div>
          <p className="text-sm text-foreground-500 font-body">لا يوجد محتوى</p>
        </div>
      ) : (
        sections.map((section) => (
          <div key={section} className="bg-background-50 rounded-lg border border-background-200/70 overflow-hidden">
            <div className="px-4 py-3 bg-background-100 border-b border-background-200/70">
              <h3 className="text-sm font-label font-semibold text-foreground-700 capitalize">{section}</h3>
            </div>
            <div className="divide-y divide-background-100">
              {items.filter((i) => i.section === section).map((item) => (
                <div key={item.id} className="px-4 py-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-foreground-400 bg-background-100 px-2 py-0.5 rounded">{item.key}</span>
                  </div>
                  {editingId === item.id ? (
                    <div className="space-y-2">
                      <input
                        value={editValueAr}
                        onChange={(e) => setEditValueAr(e.target.value)}
                        className="w-full px-3 py-2 bg-background-50 border border-background-300 rounded text-sm text-foreground-900 focus:outline-none focus:border-primary-400"
                        placeholder="العربية"
                        dir="rtl"
                      />
                      <input
                        value={editValueEn}
                        onChange={(e) => setEditValueEn(e.target.value)}
                        className="w-full px-3 py-2 bg-background-50 border border-background-300 rounded text-sm text-foreground-900 focus:outline-none focus:border-primary-400"
                        placeholder="English"
                        dir="ltr"
                      />
                      <div className="flex items-center gap-2">
                        <button onClick={saveEdit} className="px-3 py-1.5 bg-primary-500 text-background-50 text-xs rounded cursor-pointer">حفظ</button>
                        <button onClick={() => setEditingId(null)} className="px-3 py-1.5 bg-background-200 text-foreground-700 text-xs rounded cursor-pointer">إلغاء</button>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <div>
                        <span className="text-xs text-foreground-400 font-body">AR:</span>
                        <p className="text-sm text-foreground-700 font-body mt-0.5">{item.value_ar || '—'}</p>
                      </div>
                      <div>
                        <span className="text-xs text-foreground-400 font-body">EN:</span>
                        <p className="text-sm text-foreground-700 font-body mt-0.5" dir="ltr">{item.value_en || '—'}</p>
                      </div>
                      <button
                        onClick={() => startEdit(item)}
                        className="mt-1 text-xs text-primary-500 hover:text-primary-600 font-label cursor-pointer"
                      >
                        تعديل
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}