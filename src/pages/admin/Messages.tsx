import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

interface Message {
  id: string;
  sender_name: string;
  sender_email: string;
  sender_phone: string;
  subject: string;
  body: string;
  is_read: boolean;
  created_at: string;
}

export default function AdminMessages() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState<Message | null>(null);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const { data, error: dbErr } = await supabase
        .from('messages')
        .select('*')
        .order('created_at', { ascending: false });

      if (dbErr) throw dbErr;
      setMessages((data as Message[]) || []);
    } catch (err: any) {
      setError(err?.message || '');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchMessages(); }, []);

  const markAsRead = async (msg: Message) => {
    if (msg.is_read) return;
    const { error: dbErr } = await supabase
      .from('messages')
      .update({ is_read: true })
      .eq('id', msg.id);

    if (!dbErr) {
      setMessages((prev) => prev.map((m) => (m.id === msg.id ? { ...m, is_read: true } : m)));
      if (selected?.id === msg.id) setSelected({ ...msg, is_read: true });
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /></div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-heading font-bold text-foreground-950">{messages.length} رسالة</h2>
        <span className="text-xs text-foreground-500 font-body">{messages.filter((m) => !m.is_read).length} غير مقروءة</span>
      </div>

      {error && <p className="text-xs text-accent-500">{error}</p>}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Message List */}
        <div className="lg:col-span-1 bg-background-50 rounded-lg border border-background-200/70 divide-y divide-background-100 max-h-[600px] overflow-y-auto">
          {messages.length === 0 ? (
            <div className="p-8 text-center text-foreground-400 font-body text-sm">لا توجد رسائل</div>
          ) : (
            messages.map((msg) => (
              <button
                key={msg.id}
                onClick={() => { setSelected(msg); markAsRead(msg); }}
                className={`w-full text-right p-4 hover:bg-background-50/50 transition-colors cursor-pointer ${
                  selected?.id === msg.id ? 'bg-primary-50/50 border-r-2 border-primary-500' : ''
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  {!msg.is_read && <span className="w-2 h-2 rounded-full bg-primary-500 flex-shrink-0" />}
                  <span className="text-sm font-heading font-semibold text-foreground-950 truncate">{msg.sender_name}</span>
                </div>
                <p className="text-xs font-body text-foreground-600 truncate">{msg.subject}</p>
                <span className="text-xs text-foreground-400 font-body mt-1 block">
                  {new Date(msg.created_at).toLocaleDateString('ar-EG')}
                </span>
              </button>
            ))
          )}
        </div>

        {/* Message Detail */}
        <div className="lg:col-span-2 bg-background-50 rounded-lg border border-background-200/70 p-5 min-h-[400px]">
          {!selected ? (
            <div className="h-full flex items-center justify-center text-foreground-400 font-body text-sm">
              اختر رسالة من القائمة
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-background-100">
                <div>
                  <h3 className="text-base font-heading font-bold text-foreground-950">{selected.subject}</h3>
                  <p className="text-sm text-foreground-600 font-body mt-0.5">
                    {selected.sender_name} — {selected.sender_email}
                  </p>
                </div>
                <span className="text-xs text-foreground-400 font-body">
                  {new Date(selected.created_at).toLocaleString('ar-EG')}
                </span>
              </div>
              <p className="text-sm text-foreground-700 font-body leading-relaxed whitespace-pre-wrap">{selected.body}</p>
              {selected.sender_phone && (
                <div className="mt-6 pt-4 border-t border-background-100 flex items-center gap-2 text-sm text-foreground-600 font-body">
                  <i className="ri-phone-line" />
                  <span dir="ltr">{selected.sender_phone}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}