import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import supabase from '@/lib/supabase';
import RegistrationModal from '@/pages/events/components/RegistrationModal';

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

function getDaysUntil(dateStr: string, isArabic: boolean): string {
  const now = new Date();
  const target = new Date(dateStr);
  const diffMs = target.getTime() - now.getTime();
  const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  if (days < 0) return isArabic ? 'انتهت' : 'Ended';
  if (days === 0) return isArabic ? 'اليوم' : 'Today';
  if (days === 1) return isArabic ? 'بكرة' : 'Tomorrow';
  return `${days} ${isArabic ? 'يوم' : 'days'}`;
}

function formatDate(dateStr: string, isArabic: boolean): string {
  const d = new Date(dateStr);
  const options: Intl.DateTimeFormatOptions = {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  };
  return d.toLocaleDateString(isArabic ? 'ar-EG' : 'en-US', options);
}

export default function UpcomingEvents() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';

  const [events, setEvents] = useState<EventData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<EventData | null>(null);
  const [registeredIds, setRegisteredIds] = useState<Set<string>>(new Set());

  const fetchEvents = async () => {
    setLoading(true);
    setError('');

    try {
      const { data, error: dbError } = await supabase
        .from('events')
        .select('id, title_ar, title_en, description_ar, description_en, image_url, event_date, location_ar, location_en, max_participants, current_participants, is_active')
        .gt('event_date', new Date().toISOString())
        .order('event_date', { ascending: true })
        .limit(4);

      if (dbError) {
        setError(dbError.message);
      } else {
        setEvents((data as EventData[]) || []);
      }
    } catch {
      setError(t('error_generic'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleRegisterClick = (e: EventData) => {
    setSelectedEvent(e);
  };

  const handleRegistrationSuccess = () => {
    if (selectedEvent) {
      setRegisteredIds((prev) => new Set(prev).add(selectedEvent.id));
    }
    setSelectedEvent(null);
    fetchEvents();
  };

  return (
    <section className="py-14 md:py-20 bg-background-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 md:mb-14">
          <div>
            <span className="inline-block px-3 py-1 bg-accent-100 text-accent-700 text-xs font-label font-semibold rounded-full mb-4">
              {t('events')}
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground-950">
              {t('events_upcoming')}
            </h2>
            <p className="mt-2 text-sm md:text-base text-foreground-600 font-body max-w-lg">
              {t('home_upcoming_subtitle')}
            </p>
          </div>
          <Link
            to="/events"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-secondary-500 text-background-50 text-sm font-label font-semibold rounded-md hover:bg-secondary-600 transition-colors whitespace-nowrap cursor-pointer mt-4 sm:mt-0"
          >
            {t('view_all')}
            <i className={`${isArabic ? 'ri-arrow-left-line' : 'ri-arrow-right-line'} text-base`} />
          </Link>
        </div>

        {/* Loading Skeleton */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="bg-background-100 rounded-lg overflow-hidden animate-pulse">
                <div className="h-40 bg-background-200" />
                <div className="p-4 space-y-3">
                  <div className="h-3 bg-background-200 rounded w-1/3" />
                  <div className="h-5 bg-background-200 rounded w-4/5" />
                  <div className="h-3 bg-background-200 rounded w-2/3" />
                  <div className="h-2 bg-background-200 rounded-full w-full" />
                  <div className="flex items-center justify-between pt-2">
                    <div className="h-3 bg-background-200 rounded w-1/4" />
                    <div className="h-8 bg-background-200 rounded w-1/3" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent-100 mb-4">
              <i className="ri-error-warning-line text-xl text-accent-500" />
            </div>
            <p className="text-sm text-foreground-500 font-body mb-3">{error}</p>
            <button
              onClick={fetchEvents}
              className="px-5 py-2 bg-secondary-500 text-background-50 text-sm font-label font-semibold rounded-md hover:bg-secondary-600 transition-colors cursor-pointer whitespace-nowrap"
            >
              {t('retry')}
            </button>
          </div>
        )}

        {/* Events Grid */}
        {!loading && !error && events.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {events.map((event) => {
              const spotsLeft = event.max_participants - event.current_participants;
              const isFull = spotsLeft <= 0;
              const isAlmostFull = spotsLeft > 0 && spotsLeft <= 5;
              const isRegistered = registeredIds.has(event.id);
              const daysText = getDaysUntil(event.event_date, isArabic);
              const isToday = daysText === (isArabic ? 'اليوم' : 'Today');
              const isTomorrow = daysText === (isArabic ? 'بكرة' : 'Tomorrow');

              return (
                <div
                  key={event.id}
                  className="group bg-background-100 rounded-lg overflow-hidden border border-background-200/70 hover:border-background-300/60 transition-all duration-300"
                >
                  {/* Image */}
                  <div className="relative h-36 overflow-hidden">
                    <img
                      src={event.image_url}
                      alt={isArabic ? event.title_ar : event.title_en}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                    {/* Date Badge */}
                    <div className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-label font-semibold whitespace-nowrap ${
                      isToday
                        ? 'bg-primary-500 text-background-50 animate-pulse'
                        : isTomorrow
                          ? 'bg-accent-500 text-background-50'
                          : 'bg-background-50/90 text-foreground-900 backdrop-blur-sm'
                    }`}>
                      {isToday ? (isArabic ? 'اليوم!' : 'Today!') : formatDate(event.event_date, isArabic)}
                    </div>

                    {/* Days remaining */}
                    {!isToday && (
                      <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-background-950/60 backdrop-blur-sm text-xs font-body text-background-50 whitespace-nowrap">
                        <i className="ri-time-line mr-1" />
                        {daysText}
                      </div>
                    )}

                    {/* Almost full badge */}
                    {isAlmostFull && (
                      <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-accent-500/90 text-xs font-label font-semibold text-background-50 whitespace-nowrap">
                        {isArabic ? `آخر ${spotsLeft}!` : `Last ${spotsLeft}!`}
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <h3 className="text-sm font-heading font-bold text-foreground-950 line-clamp-2 leading-snug mb-1.5">
                      {isArabic ? event.title_ar : event.title_en}
                    </h3>

                    <div className="flex items-center gap-1.5 text-xs text-foreground-500 font-body mb-2">
                      <i className="ri-map-pin-line text-foreground-400" />
                      <span className="line-clamp-1">
                        {isArabic ? event.location_ar : event.location_en}
                      </span>
                    </div>

                    {/* Spots bar */}
                    <div className="mb-3">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-body text-foreground-500">
                          {isFull
                            ? t('events_full')
                            : `${spotsLeft} ${isArabic ? 'مكان متبقي' : 'spots left'}`}
                        </span>
                        <span className="font-body text-foreground-400">
                          {event.current_participants}/{event.max_participants}
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-background-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isFull
                              ? 'bg-foreground-300'
                              : isAlmostFull
                                ? 'bg-accent-500'
                                : 'bg-primary-500'
                          }`}
                          style={{ width: `${Math.min(100, (event.current_participants / event.max_participants) * 100)}%` }}
                        />
                      </div>
                    </div>

                    {/* CTA */}
                    <button
                      onClick={() => !isFull && !isRegistered && handleRegisterClick(event)}
                      disabled={isFull || isRegistered}
                      className={`w-full py-2 rounded-md text-xs font-label font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                        isRegistered
                          ? 'bg-primary-100 text-primary-600'
                          : isFull
                            ? 'bg-background-200 text-foreground-400 cursor-not-allowed'
                            : 'bg-primary-500 text-background-50 hover:bg-primary-600 active:scale-[0.97]'
                      }`}
                    >
                      {isRegistered ? (
                        <span className="flex items-center justify-center gap-1.5">
                          <i className="ri-check-line" />
                          {isArabic ? 'مسجل' : 'Registered'}
                        </span>
                      ) : isFull ? (
                        t('events_full')
                      ) : (
                        <span className="flex items-center justify-center gap-1.5">
                          <i className="ri-user-add-line" />
                          {isArabic ? 'سجل دلوقتي' : 'Register Now'}
                        </span>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && events.length === 0 && (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-background-100 mb-4">
              <i className="ri-calendar-event-line text-xl text-foreground-400" />
            </div>
            <p className="text-sm text-foreground-500 font-body">
              {isArabic ? 'مافيش فعاليات قادمة حاليًا — تابعنا على السوشيال ميديا!' : 'No upcoming events right now — follow us on social media!'}
            </p>
          </div>
        )}

        {/* Mobile View All link */}
        <div className="text-center mt-8 sm:hidden">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-secondary-500 text-background-50 text-sm font-label font-semibold rounded-md hover:bg-secondary-600 transition-colors whitespace-nowrap cursor-pointer"
          >
            {t('view_all')}
            <i className={`${isArabic ? 'ri-arrow-left-line' : 'ri-arrow-right-line'} text-base`} />
          </Link>
        </div>

        {/* Registration Modal */}
        {selectedEvent && (
          <RegistrationModal
            event={selectedEvent}
            onClose={() => setSelectedEvent(null)}
            onSuccess={handleRegistrationSuccess}
          />
        )}
      </div>
    </section>
  );
}