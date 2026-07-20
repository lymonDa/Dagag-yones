import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { Navigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import type { User, Session } from '@supabase/supabase-js';

/* ============================================================
   الأنواع
   ============================================================ */
type UserRole = 'customer' | 'owner' | 'admin';

interface Profile {
  id: string;
  full_name: string;
  phone: string;
  address: string;
  role: UserRole;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

interface AuthState {
  user: User | null;
  profile: Profile | null;
  session: Session | null;
  loading: boolean;
  error: string | null;
}

interface AuthContextValue extends AuthState {
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, fullName: string, phone: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  isAdmin: boolean;
  isOwner: boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    profile: null,
    session: null,
    loading: true,
    error: null,
  });

  /* جلب البروفايل من قاعدة البيانات */
  const fetchProfile = useCallback(async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (error) throw error;
      return data as Profile | null;
    } catch (err) {
      console.error('Failed to fetch profile:', err);
      return null;
    }
  }, []);

  /* تحديث البروفايل */
  const refreshProfile = useCallback(async () => {
    if (!state.user) return;
    const profile = await fetchProfile(state.user.id);
    if (profile) {
      setState((prev) => ({ ...prev, profile }));
    }
  }, [state.user, fetchProfile]);

  /* تسجيل الدخول */
  const signIn = useCallback(async (email: string, password: string) => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;

      if (data.user) {
        const profile = await fetchProfile(data.user.id);
        setState((prev) => ({
          ...prev,
          user: data.user,
          session: data.session,
          profile,
          loading: false,
        }));
      }
    } catch (err: any) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: err?.message || 'فشل تسجيل الدخول',
      }));
      throw err;
    }
  }, [fetchProfile]);

  /* إنشاء حساب جديد */
  const signUp = useCallback(async (email: string, password: string, fullName: string, phone: string) => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName, phone },
        },
      });
      if (error) throw error;

      if (data.user) {
        /* انتظر trigger إنشاء البروفايل */
        await new Promise((r) => setTimeout(r, 500));
        const profile = await fetchProfile(data.user.id);
        setState((prev) => ({
          ...prev,
          user: data.user,
          session: data.session,
          profile,
          loading: false,
        }));
      }
    } catch (err: any) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: err?.message || 'فشل إنشاء الحساب',
      }));
      throw err;
    }
  }, [fetchProfile]);

  /* تسجيل الخروج */
  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    setState({
      user: null,
      profile: null,
      session: null,
      loading: false,
      error: null,
    });
  }, []);

  /* التحقق من الجلسة عند التحميل */
  useEffect(() => {
    let mounted = true;

    const init = async () => {
      try {
        const { data } = await supabase.auth.getSession();
        if (!mounted) return;

        if (data.session?.user) {
          const profile = await fetchProfile(data.session.user.id);
          if (mounted) {
            setState((prev) => ({
              ...prev,
              user: data.session.user,
              session: data.session,
              profile,
              loading: false,
            }));
          }
        } else {
          if (mounted) setState((prev) => ({ ...prev, loading: false }));
        }
      } catch {
        if (mounted) setState((prev) => ({ ...prev, loading: false }));
      }
    };

    /* الاستماع لتغيير حالة المصادقة */
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      if (session?.user) {
        /* ⛔ ممنوع async في callback — استخدم .then() */
        fetchProfile(session.user.id).then((profile) => {
          if (mounted) {
            setState((prev) => ({
              ...prev,
              user: session.user,
              session,
              profile,
              loading: false,
            }));
          }
        });
      } else {
        setState((prev) => ({
          ...prev,
          user: null,
          profile: null,
          session: null,
          loading: false,
        }));
      }
    });

    init();

    return () => {
      mounted = false;
      listener?.subscription.unsubscribe();
    };
  }, [fetchProfile]);

  const isAdmin = state.profile?.role === 'admin' || state.profile?.role === 'owner';
  const isOwner = state.profile?.role === 'owner';

  return (
    <AuthContext.Provider
      value={{
        ...state,
        signIn,
        signUp,
        signOut,
        refreshProfile,
        isAdmin,
        isOwner,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

/* Hook للوصول إلى AuthContext */
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

/* ============================================================
   AuthGuard — حماية الصفحات
   ============================================================ */
interface AuthGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requireAdmin?: boolean;
  fallbackPath?: string;
}

export function AuthGuard({
  children,
  requireAuth = false,
  requireAdmin = false,
  fallbackPath = '/login',
}: AuthGuardProps) {
  const { user, profile, loading, isAdmin } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-foreground-600 font-body text-sm">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  /* يتطلب تسجيل دخول */
  if (requireAuth && !user) {
    return <Navigate to={fallbackPath} replace />;
  }

  /* يتطلب صلاحية أدمن */
  if (requireAdmin && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}