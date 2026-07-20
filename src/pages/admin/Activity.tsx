import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

interface ActivityLog {
  id: string;
  table_name: string;
  action: string;
  details: any;
  created_at: string;
}

const tableLabels: Record<string, string> = {
  orders: 'الطلبات',
  products: 'المنتجات',
  offers: 'العروض',
  events: 'الفعاليات',
  messages: 'الرسائل',
  settings: 'الإعدادات',
  profiles: 'المستخدمين',
};

const actionLabels: Record<string, string> = {
  INSERT: 'إضافة',
  UPDATE: 'تعديل',
  DELETE: 'حذف',
};

export default function AdminActivity() {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const { data, error: dbErr } = await supabase
        .from('activity_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100);

      if (dbErr) throw dbErr;
      setLogs((data as ActivityLog[]) || []);
    } catch (err: any) {
      setError(err?.message || '');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchLogs(); }, []);

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-heading font-bold text-foreground-950">آخر {logs.length} نشاط</h2>
        {error && <span className="text-xs text-accent-500">{error}</span>}
      </div>

      {logs.length === 0 ? (
        <div className="bg-background-50 rounded-lg border border-background-200/70 p-12 text-center">
          <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-background-100 mb-3">
            <i className="ri-history-line text-xl text-foreground-400" />
          </div>
          <p className="text-sm text-foreground-500 font-body">لا يوجد نشاط حتى الآن</p>
        </div>
      ) : (
        <div className="bg-background-50 rounded-lg border border-background-200/70 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-background-200/70 bg-background-100">
                  <th className="text-right px-4 py-3 text-xs font-label font-semibold text-foreground-500">الجدول</th>
                  <th className="text-right px-4 py-3 text-xs font-label font-semibold text-foreground-500">الإجراء</th>
                  <th className="text-right px-4 py-3 text-xs font-label font-semibold text-foreground-500">التفاصيل</th>
                  <th className="text-right px-4 py-3 text-xs font-label font-semibold text-foreground-500">التاريخ</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log.id} className="border-b border-background-100 hover:bg-background-50/50 transition-colors">
                    <td className="px-4 py-3">
                      <span className="text-xs font-label font-medium text-foreground-700">
                        {tableLabels[log.table_name] || log.table_name}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-label font-semibold ${
                        log.action === 'INSERT' ? 'bg-green-100 text-green-700' :
                        log.action === 'UPDATE' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-accent-100 text-accent-700'
                      }`}>
                        {actionLabels[log.action] || log.action}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-xs text-foreground-500 font-body max-w-xs truncate">
                        {typeof log.details === 'object' ? JSON.stringify(log.details).slice(0, 80) : String(log.details || '').slice(0, 80)}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-xs text-foreground-400 font-body whitespace-nowrap">
                      {new Date(log.created_at).toLocaleString('ar-EG')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}