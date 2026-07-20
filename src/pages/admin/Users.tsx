import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

interface Profile {
  id: string;
  full_name: string;
  email?: string;
  phone: string;
  role: string;
  created_at: string;
}

export default function AdminUsers() {
  const [users, setUsers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data, error: dbErr } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (dbErr) throw dbErr;
      setUsers((data as Profile[]) || []);
    } catch (err: any) {
      setError(err?.message || '');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const changeRole = async (userId: string, newRole: string) => {
    const { error: dbErr } = await supabase
      .from('profiles')
      .update({ role: newRole })
      .eq('id', userId);

    if (!dbErr) {
      setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u)));
    }
  };

  const roleColors: Record<string, string> = {
    admin: 'bg-purple-100 text-purple-700',
    owner: 'bg-primary-100 text-primary-700',
    customer: 'bg-foreground-100 text-foreground-600',
  };
  const roleLabels: Record<string, string> = {
    admin: 'أدمن',
    owner: 'مالك',
    customer: 'عميل',
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-heading font-bold text-foreground-950">{users.length} مستخدم</h2>
        {error && <span className="text-xs text-accent-500">{error}</span>}
      </div>

      <div className="bg-background-50 rounded-lg border border-background-200/70 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-background-200/70 bg-background-100">
                <th className="text-right px-4 py-3 text-xs font-label font-semibold text-foreground-500">المستخدم</th>
                <th className="text-right px-4 py-3 text-xs font-label font-semibold text-foreground-500">الهاتف</th>
                <th className="text-right px-4 py-3 text-xs font-label font-semibold text-foreground-500">الدور</th>
                <th className="text-right px-4 py-3 text-xs font-label font-semibold text-foreground-500">تاريخ التسجيل</th>
                <th className="text-right px-4 py-3 text-xs font-label font-semibold text-foreground-500">تغيير الدور</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-foreground-400 font-body">لا يوجد مستخدمين</td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user.id} className="border-b border-background-100 hover:bg-background-50/50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-secondary-100 flex items-center justify-center text-secondary-600 font-heading font-bold text-sm">
                          {user.full_name?.[0] || '?'}
                        </div>
                        <div>
                          <p className="text-sm font-heading font-semibold text-foreground-950">{user.full_name || '—'}</p>
                          <p className="text-xs text-foreground-400 font-body" dir="ltr">{user.email || '—'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-foreground-600 font-body" dir="ltr">{user.phone || '—'}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-label font-semibold ${roleColors[user.role] || roleColors.customer}`}>
                        {roleLabels[user.role] || user.role}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-foreground-500 font-body">
                      {new Date(user.created_at).toLocaleDateString('ar-EG')}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={user.role}
                        onChange={(e) => changeRole(user.id, e.target.value)}
                        className="px-2 py-1 bg-background-50 border border-background-300 rounded text-xs font-body text-foreground-700 focus:outline-none focus:border-primary-400 cursor-pointer"
                      >
                        <option value="customer">عميل</option>
                        <option value="owner">مالك</option>
                        <option value="admin">أدمن</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}