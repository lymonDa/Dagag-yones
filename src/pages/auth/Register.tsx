import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/components/feature/AuthProvider';
import { useState, useEffect, useRef } from 'react';

export default function Register() {
  const { t } = useTranslation();
  const { signUp, isAdmin, profile, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const registered = useRef(false);

  /* بعد إنشاء الحساب بنجاح — توجيه ذكي */
  useEffect(() => {
    if (!authLoading && profile && !registered.current) {
      registered.current = true;
      if (isAdmin) {
        navigate('/admin', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    }
  }, [authLoading, profile, isAdmin, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signUp(email, password, fullName, phone);
      /* التوجيه هيتم تلقائيًا في useEffect لما profile يتحمّل */
    } catch (err: any) {
      setError(err?.message || t('error_generic'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-background-50 border border-background-200 rounded-lg p-8">
          <h1 className="font-heading text-2xl text-foreground-950 text-center mb-6">
            {t('register')}
          </h1>
          {error && (
            <div className="bg-accent-100 text-accent-700 rounded-md p-3 mb-4 text-sm">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-label text-foreground-700 mb-1">
                {t('full_name')}
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="w-full px-4 py-2.5 border border-background-300 rounded-md bg-background-50 text-foreground-900 text-sm focus:outline-none focus:border-primary-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-label text-foreground-700 mb-1">
                {t('phone_number')}
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full px-4 py-2.5 border border-background-300 rounded-md bg-background-50 text-foreground-900 text-sm focus:outline-none focus:border-primary-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-label text-foreground-700 mb-1">
                {t('email')}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2.5 border border-background-300 rounded-md bg-background-50 text-foreground-900 text-sm focus:outline-none focus:border-primary-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-label text-foreground-700 mb-1">
                {t('password')}
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-2.5 border border-background-300 rounded-md bg-background-50 text-foreground-900 text-sm focus:outline-none focus:border-primary-500 transition-colors"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-primary-500 hover:bg-primary-600 text-background-50 rounded-md font-label text-sm transition-colors disabled:opacity-60 whitespace-nowrap cursor-pointer"
            >
              {loading ? t('loading') : t('register')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}