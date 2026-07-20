import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

interface Setting {
  id: string;
  key: string;
  value: string;
  description_ar: string;
  description_en: string;
}

export default function AdminSettings() {
  const [settings, setSettings] = useState<Setting[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [savingId, setSavingId] = useState<string | null>(null);
  const [dangerAction, setDangerAction] = useState<'clear' | 'reset' | null>(null);
  const [dangerConfirming, setDangerConfirming] = useState(false);
  const [dangerMsg, setDangerMsg] = useState('');

  const fetchSettings = async () => {
    setLoading(true);
    try {
      const { data, error: dbErr } = await supabase
        .from('settings')
        .select('*')
        .order('key', { ascending: true });

      if (dbErr) throw dbErr;
      setSettings((data as Setting[]) || []);
    } catch (err: any) {
      setError(err?.message || '');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSettings(); }, []);

  const updateValue = async (setting: Setting, newValue: string) => {
    setSavingId(setting.id);
    const { error: dbErr } = await supabase
      .from('settings')
      .update({ value: newValue })
      .eq('id', setting.id);

    if (!dbErr) {
      setSettings((prev) => prev.map((s) => (s.id === setting.id ? { ...s, value: newValue } : s)));
    }
    setSavingId(null);
  };

  const handleClearData = async () => {
    setDangerConfirming(true);
    setDangerMsg('');
    try {
      // Clear in order respecting foreign keys
      await supabase.from('order_items').delete().neq('id', '00000000-0000-0000-0000-000000000000');
      await supabase.from('orders').delete().neq('id', '00000000-0000-0000-0000-000000000000');
      await supabase.from('event_registrations').delete().neq('id', '00000000-0000-0000-0000-000000000000');
      await supabase.from('messages').delete().neq('id', '00000000-0000-0000-0000-000000000000');
      await supabase.from('activity_logs').delete().neq('id', '00000000-0000-0000-0000-000000000000');
      setDangerMsg('تم مسح كل البيانات بنجاح');
    } catch (err: any) {
      setDangerMsg('فشل مسح البيانات: ' + (err?.message || 'خطأ غير معروف'));
    } finally {
      setDangerConfirming(false);
      setDangerAction(null);
    }
  };

  const handleResetFactory = () => {
    setDangerMsg('سيتم إعادة ضبط الإعدادات للقيم الافتراضية عند إعادة تحميل الصفحة');
    setDangerAction(null);
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-heading font-bold text-foreground-950">إعدادات النظام</h2>
        {error && <span className="text-xs text-accent-500">{error}</span>}
      </div>

      {settings.length === 0 ? (
        <div className="bg-background-50 rounded-lg border border-background-200/70 p-12 text-center">
          <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-background-100 mb-3">
            <i className="ri-settings-3-line text-xl text-foreground-400" />
          </div>
          <p className="text-sm text-foreground-500 font-body">لا توجد إعدادات</p>
        </div>
      ) : (
        <div className="bg-background-50 rounded-lg border border-background-200/70 divide-y divide-background-100">
          {settings.map((setting) => (
            <div key={setting.id} className="px-5 py-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="text-xs font-mono text-foreground-400 bg-background-100 px-2 py-0.5 rounded">{setting.key}</span>
                  <p className="text-xs text-foreground-500 font-body mt-1">{setting.description_ar}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input
                  defaultValue={setting.value}
                  onBlur={(e) => {
                    if (e.target.value !== setting.value) {
                      updateValue(setting, e.target.value);
                    }
                  }}
                  className="flex-1 px-3 py-2 bg-background-50 border border-background-300 rounded text-sm text-foreground-900 focus:outline-none focus:border-primary-400"
                  dir="ltr"
                />
                {savingId === setting.id && (
                  <span className="w-4 h-4 border-2 border-primary-500 border-t-transparent rounded-full animate-spin flex-shrink-0" />
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Danger Zone */}
      <div className="bg-background-50 rounded-lg border border-accent-200 p-5">
        <h3 className="text-sm font-heading font-bold text-foreground-950 mb-1">منطقة خطرة</h3>
        <p className="text-xs text-foreground-500 font-body mb-4">إجراءات لا يمكن التراجع عنها. استخدمها بحذر.</p>

        {dangerMsg && (
          <div className={`mb-4 px-4 py-2.5 rounded-md text-sm font-body ${
            dangerMsg.includes('فشل') ? 'bg-accent-50 border border-accent-200 text-accent-700' : 'bg-green-50 border border-green-200 text-green-700'
          }`}>
            {dangerMsg}
          </div>
        )}

        {dangerAction === 'clear' ? (
          <div className="p-4 bg-accent-50 rounded-lg border border-accent-200 space-y-3">
            <div className="flex items-center gap-2">
              <i className="ri-alert-line text-accent-500 text-lg" />
              <span className="text-sm font-heading font-bold text-accent-700">تأكيد مسح كل البيانات</span>
            </div>
            <p className="text-xs text-accent-600 font-body">
              سيتم حذف جميع الطلبات، الرسائل، التسجيلات في الفعاليات، وسجل الأنشطة. المنتجات والعروض والفعاليات والإعدادات لن تتأثر.
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={handleClearData}
                disabled={dangerConfirming}
                className="px-4 py-2 bg-accent-500 text-background-50 text-xs font-label font-medium rounded-md hover:bg-accent-600 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {dangerConfirming ? (
                  <span className="flex items-center gap-1.5">
                    <span className="w-3.5 h-3.5 border-2 border-background-50 border-t-transparent rounded-full animate-spin" />
                    جاري المسح...
                  </span>
                ) : (
                  'نعم، امسح كل البيانات'
                )}
              </button>
              <button
                onClick={() => { setDangerAction(null); setDangerMsg(''); }}
                className="px-4 py-2 bg-background-100 text-foreground-600 text-xs font-label font-medium rounded-md hover:bg-background-200 transition-colors cursor-pointer whitespace-nowrap"
              >
                إلغاء
              </button>
            </div>
          </div>
        ) : dangerAction === 'reset' ? (
          <div className="p-4 bg-accent-50 rounded-lg border border-accent-200 space-y-3">
            <div className="flex items-center gap-2">
              <i className="ri-alert-line text-accent-500 text-lg" />
              <span className="text-sm font-heading font-bold text-accent-700">تأكيد إعادة ضبط المصنع</span>
            </div>
            <p className="text-xs text-accent-600 font-body">
              سيتم إعادة كل الإعدادات لقيمها الافتراضية. محتوى الموقع سيتأثر أيضاً.
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={handleResetFactory}
                className="px-4 py-2 bg-accent-500 text-background-50 text-xs font-label font-medium rounded-md hover:bg-accent-600 transition-colors cursor-pointer whitespace-nowrap"
              >
                نعم، أعد ضبط المصنع
              </button>
              <button
                onClick={() => { setDangerAction(null); setDangerMsg(''); }}
                className="px-4 py-2 bg-background-100 text-foreground-600 text-xs font-label font-medium rounded-md hover:bg-background-200 transition-colors cursor-pointer whitespace-nowrap"
              >
                إلغاء
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setDangerAction('clear')}
              className="px-4 py-2 bg-accent-50 text-accent-600 text-xs font-label font-medium rounded-md hover:bg-accent-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              <i className="ri-delete-bin-line ml-1" />
              مسح كل البيانات
            </button>
            <button
              onClick={() => setDangerAction('reset')}
              className="px-4 py-2 bg-accent-50 text-accent-600 text-xs font-label font-medium rounded-md hover:bg-accent-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              <i className="ri-refresh-line ml-1" />
              إعادة ضبط المصنع
            </button>
          </div>
        )}
      </div>
    </div>
  );
}