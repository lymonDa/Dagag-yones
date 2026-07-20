import { useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import supabase from '@/lib/supabase';

interface EventData {
  id: string;
  title_ar: string;
  title_en: string;
  description_ar: string;
  description_en: string;
  image_url: string;
  event_date: string;
  location_ar: string;
  location_en: string;
  max_participants: number;
  current_participants: number;
  is_active: boolean;
}

interface RegistrationModalProps {
  event: EventData;
  onClose: () => void;
  onSuccess: () => void;
}

export default function RegistrationModal({ event, onClose, onSuccess }: RegistrationModalProps) {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';

  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestCount, setGuestCount] = useState(1);
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const spotsLeft = event.max_participants - event.current_participants;

  const validate = (): string | null => {
    if (!guestName.trim()) {
      return isArabic ? 'من فضلك أدخل اسمك' : 'Please enter your name';
    }
    if (!guestPhone.trim()) {
      return isArabic ? 'من فضلك أدخل رقم هاتفك' : 'Please enter your phone number';
    }
    if (!/^01[0125][0-9]{8}$/.test(guestPhone.trim())) {
      return isArabic ? 'رقم الهاتف غير صحيح' : 'Invalid phone number';
    }
    if (guestCount < 1) return null;
    return null;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const validationError = validate();
    if (validationError) {
      setErrorMsg(validationError);
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      const { data, error } = await supabase.functions.invoke('event-register', {
        body: {
          event_id: event.id,
          guest_name: guestName.trim(),
          guest_phone: guestPhone.trim(),
          guest_count: guestCount,
          notes: notes.trim(),
        },
      });

      if (error) {
        throw error;
      }

      const parsed = data as { success?: boolean; error?: string };

      if (parsed?.success) {
        setStatus('success');
        setTimeout(() => {
          onSuccess();
        }, 2000);
      } else {
        setErrorMsg(parsed?.error || t('events_registration_error'));
        setStatus('error');
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : t('events_registration_error');
      setErrorMsg(message);
      setStatus('error');
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-background-950/50 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="relative w-full max-w-md bg-background-50 rounded-xl shadow-lg animate-[fadeInUp_0.3s_ease-out] overflow-hidden">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-background-100 text-foreground-500 hover:bg-background-200 hover:text-foreground-700 transition-colors cursor-pointer z-10"
            aria-label={isArabic ? 'إغلاق' : 'Close'}
          >
            <i className="ri-close-line" />
          </button>

          {/* Event header */}
          <div className="relative h-36">
            <img
              src={event.image_url}
              alt={isArabic ? event.title_ar : event.title_en}
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-3 left-4 right-12">
              <h3 className="text-sm font-heading font-bold text-background-50 line-clamp-1">
                {isArabic ? event.title_ar : event.title_en}
              </h3>
            </div>
          </div>

          {/* Content */}
          {status === 'success' ? (
            <div className="p-6 text-center">
              <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-primary-100 mb-4">
                <i className="ri-check-line text-2xl text-primary-500" />
              </div>
              <h4 className="text-lg font-heading font-bold text-foreground-950 mb-2">
                {t('events_registration_success')}
              </h4>
              <p className="text-sm text-foreground-500 font-body">
                {t('events_registration_success_msg')}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6" noValidate>
              <h4 className="text-base font-heading font-bold text-foreground-950 mb-4">
                {t('events_registration_title')}
              </h4>

              {errorMsg && (
                <div className="mb-4 p-3 bg-accent-50 border border-accent-200 rounded-md text-xs text-accent-600 font-body flex items-start gap-2">
                  <i className="ri-error-warning-line flex-shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Guest Name */}
              <div className="mb-3">
                <label className="block text-xs font-label font-medium text-foreground-700 mb-1.5">
                  {isArabic ? 'الاسم' : 'Name'} <span className="text-accent-500">*</span>
                </label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full px-3 py-2 bg-background-50 border border-background-300 rounded-md text-sm font-body text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
                  placeholder={isArabic ? 'محمد أحمد' : 'Mohamed Ahmed'}
                />
              </div>

              {/* Phone */}
              <div className="mb-3">
                <label className="block text-xs font-label font-medium text-foreground-700 mb-1.5">
                  {isArabic ? 'رقم الهاتف' : 'Phone'} <span className="text-accent-500">*</span>
                </label>
                <div className="flex items-center border border-background-300 rounded-md overflow-hidden focus-within:border-primary-400 focus-within:ring-2 focus-within:ring-primary-100 transition-all">
                  <span className="px-3 py-2 bg-background-100 text-sm font-body text-foreground-500 border-r border-background-300 whitespace-nowrap">
                    +20
                  </span>
                  <input
                    type="tel"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value.replace(/[^0-9]/g, ''))}
                    className="flex-1 px-3 py-2 bg-background-50 text-sm font-body text-foreground-900 placeholder:text-foreground-400 focus:outline-none"
                    placeholder="01001234567"
                    maxLength={11}
                    dir="ltr"
                  />
                </div>
              </div>

              {/* Guest count */}
              <div className="mb-3">
                <label className="block text-xs font-label font-medium text-foreground-700 mb-1.5">
                  {t('events_registration_guest_count')}
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setGuestCount((prev) => Math.max(1, prev - 1))}
                    className="w-9 h-9 flex items-center justify-center rounded-md border border-background-300 text-foreground-600 hover:bg-background-100 transition-colors cursor-pointer"
                    disabled={guestCount <= 1}
                  >
                    <i className="ri-subtract-line" />
                  </button>
                  <div className="flex-1 text-center">
                    <span className="text-lg font-heading font-bold text-foreground-900">{guestCount}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setGuestCount((prev) => Math.min(spotsLeft, prev + 1))}
                    className="w-9 h-9 flex items-center justify-center rounded-md border border-background-300 text-foreground-600 hover:bg-background-100 transition-colors cursor-pointer"
                    disabled={guestCount >= spotsLeft}
                  >
                    <i className="ri-add-line" />
                  </button>
                </div>
                {spotsLeft <= 5 && (
                  <p className="mt-1.5 text-xs text-accent-500 font-body">
                    {isArabic
                      ? `تنبيه: ${spotsLeft} أماكن فقط متبقية!`
                      : `Only ${spotsLeft} spots left!`}
                  </p>
                )}
              </div>

              {/* Notes */}
              <div className="mb-5">
                <label className="block text-xs font-label font-medium text-foreground-700 mb-1.5">
                  {t('events_registration_notes')}
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2.5 bg-background-50 border border-background-300 rounded-md text-sm font-body text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all resize-none h-20"
                  placeholder={t('events_registration_notes_placeholder')}
                  maxLength={500}
                />
                <p className="mt-1 text-xs text-foreground-400 font-body text-right">
                  {notes.length}/500
                </p>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'submitting' || spotsLeft <= 0}
                className="w-full py-3 bg-primary-500 text-background-50 text-sm font-label font-semibold rounded-md hover:bg-primary-600 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 whitespace-nowrap cursor-pointer"
              >
                {status === 'submitting' ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-background-50/30 border-t-background-50 rounded-full animate-spin" />
                    {isArabic ? 'جارِ التسجيل...' : 'Registering...'}
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <i className="ri-user-add-line" />
                    {t('events_registration_submit')}
                  </span>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </>
  );
}