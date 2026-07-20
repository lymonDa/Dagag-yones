import { useState, useEffect, useMemo, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useCountdown } from '@/hooks/useCountdown';
import supabase from '@/lib/supabase';
import RegistrationModal from '@/pages/events/components/RegistrationModal';
import { getWebPageSchema, getEventSchema } from '@/seo/schemas';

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

function CountdownBlock({ targetDate }: { targetDate: string }) {
  const { t } = useTranslation();
  const cd = useCountdown(targetDate);

  if (cd.isExpired) {
    return (
      <span className="text-xs font-body font-medium text-foreground-400 bg-background-200/70 px-3 py-1 rounded-full whitespace-nowrap">
        {t('events_closed')}
      </span>
    );
  }

  return (
    <div className="flex items-center gap-1.5" dir="ltr">
      {cd.days > 0 && (
        <span className="flex items-center gap-1 bg-background-950/80 text-background-50 text-xs font-label font-bold px-2 py-1 rounded-md">
          {cd.days}
          <span className="text-[10px] font-normal text-background-50/70">{t('events_days')}</span>
        </span>
      )}
      <span className="flex items-center gap-1 bg-background-950/80 text-background-50 text-xs font-label font-bold px-2 py-1 rounded-md">
        {String(cd.hours).padStart(2, '0')}
        <span className="text-[10px] font-normal text-background-50/70">{t('events_hours')}</span>
      </span>
      <span className="flex items-center gap-1 bg-background-950/80 text-background-50 text-xs font-label font-bold px-2 py-1 rounded-md">
        {String(cd.minutes).padStart(2, '0')}
        <span className="text-[10px] font-normal text-background-50/70">{t('events_minutes')}</span>
      </span>
      <span className="flex items-center gap-1 bg-background-950/80 text-background-50 text-xs font-label font-bold px-2 py-1 rounded-md">
        {String(cd.seconds).padStart(2, '0')}
        <span className="text-[10px] font-normal text-background-50/70">{t('events_seconds')}</span>
      </span>
    </div>
  );
}

function formatDate(dateStr: string, isArabic: boolean): { date: string; time: string } {
  const d = new Date(dateStr);
  const date = d.toLocaleDateString(isArabic ? 'ar-EG' : 'en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const time = d.toLocaleTimeString(isArabic ? 'ar-EG' : 'en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
  return { date, time };
}

function isUpcoming(dateStr: string): boolean {
  return new Date(dateStr).getTime() > Date.now();
}

export default function EventsPage() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';

  const [events, setEvents] = useState<EventData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<EventData | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const fetchEvents = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data, error: fetchError } = await supabase
        .from('events')
        .select('*')
        .order('event_date', { ascending: true });

      if (fetchError) throw fetchError;
      setEvents((data as EventData[]) || []);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : (isArabic ? 'فشل تحميل الفعاليات' : 'Failed to load events');
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [isArabic]);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents, refreshKey]);

  const upcomingEvents = useMemo(
    () => events.filter((e) => isUpcoming(e.event_date) && e.is_active),
    [events]
  );

  const pastEvents = useMemo(
    () => events.filter((e) => !isUpcoming(e.event_date) || !e.is_active),
    [events]
  );

  // Build JSON-LD schemas for each upcoming event
  const eventsLD = useMemo(
    () =>
      upcomingEvents
        .map((event) => JSON.stringify(getEventSchema(event, isArabic)))
        .join(''),
    [upcomingEvents, isArabic],
  );

  const webPageLD = JSON.stringify(
    getWebPageSchema(
      isArabic ? 'فعاليات دجاج يونس — أمسيات وتحديات قنا' : 'Dagag Younes Events — Nights & Challenges Qena',
      isArabic
        ? 'اكتشف فعاليات دجاج يونس القادمة — أمسيات، تحديات، ورش عمل وحفلات في قنا. سجل الآن ولا تفوّت الفرصة!'
        : 'Discover upcoming Dagag Younes events — nights, challenges, workshops & parties in Qena. Register now and don\'t miss out!',
      '/events',
    ),
  );

  const handleRegistrationSuccess = () => {
    // Refetch events to get updated participant counts
    setRefreshKey((k) => k + 1);
  };

  return (
    <div className="min-h-screen bg-background-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: webPageLD }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: eventsLD }} />
      <Navbar />

      {/* ── Hero Section ── */}
      <section className="relative h-[360px] md:h-[480px] w-full overflow-hidden">
        <img
          src="https://readdy.ai/api/search-image?query=Dramatic%20festival%20party%20atmosphere%20with%20warm%20string%20lights%20overhead%20crowd%20celebrating%20with%20hands%20raised%20colorful%20confetti%20falling%20dark%20moody%20evening%20sky%20golden%20hour%20twilight%20cinematic%20event%20photography%20vibrant%20energy%20rich%20warm%20tones&width=1920&height=900&seq=events-hero-01&orientation=landscape"
          alt={isArabic ? 'فعاليات دجاج يونس' : 'Dagag Younes Events'}
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/60" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <span className="inline-block px-4 py-1.5 bg-accent-500/90 text-background-50 text-xs font-label font-semibold rounded-full mb-4 backdrop-blur-sm">
            {isArabic ? 'لا تفوّت الفرصة!' : 'Don\'t Miss Out!'}
          </span>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-background-50">
            {isArabic ? 'فعاليات دجاج يونس' : 'Dagag Younes Events'}
          </h1>
          <p className="mt-4 text-sm md:text-base text-background-50/80 font-body max-w-xl">
            {isArabic
              ? 'أمسيات، تحديات، ورش عمل، وحفلات — كل حاجة معمولة عشان تفرحك وتخليك تحس بطعم الحياة!'
              : 'Nights, challenges, workshops, and parties — everything crafted to bring you joy and the taste of life!'}
          </p>
          <a
            href="#upcoming"
            className="inline-flex items-center gap-2 mt-8 px-5 py-2.5 bg-background-50/15 backdrop-blur-sm text-background-50 border border-background-50/30 text-sm font-label font-semibold rounded-full hover:bg-background-50/25 transition-colors whitespace-nowrap cursor-pointer"
          >
            <i className="ri-arrow-down-line" />
            {isArabic ? 'شوف الفعاليات' : 'Explore Events'}
          </a>
        </div>
      </section>

      {/* ── Upcoming Events ── */}
      <section id="upcoming" className="py-14 md:py-20 bg-background-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-14">
            <div>
              <span className="inline-block px-3 py-1 bg-accent-100 text-accent-700 text-xs font-label font-semibold rounded-full mb-3">
                {t('events_upcoming')}
              </span>
              <h2 className="text-2xl md:text-4xl font-heading font-bold text-foreground-950">
                {isArabic ? 'قريبًا في دجاج يونس' : 'Coming Soon at Dagag Younes'}
              </h2>
            </div>
            {!loading && (
              <p className="text-sm text-foreground-400 font-body mt-2 md:mt-0">
                {upcomingEvents.length} {isArabic ? 'فعالية قادمة' : 'upcoming events'}
              </p>
            )}
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center py-20">
              <div className="flex flex-col items-center gap-3">
                <span className="w-10 h-10 border-2 border-primary-200 border-t-primary-500 rounded-full animate-spin" />
                <span className="text-sm text-foreground-400 font-body">{t('loading')}</span>
              </div>
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <div className="text-center py-16">
              <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-accent-100 mb-4">
                <i className="ri-error-warning-line text-2xl text-accent-500" />
              </div>
              <p className="text-sm text-foreground-500 font-body mb-4">{error}</p>
              <button
                onClick={() => setRefreshKey((k) => k + 1)}
                className="px-5 py-2 bg-primary-500 text-background-50 text-sm font-label font-semibold rounded-md hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
              >
                {t('retry')}
              </button>
            </div>
          )}

          {/* Events Grid */}
          {!loading && !error && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {upcomingEvents.map((event, idx) => {
                  const spotsLeft = event.max_participants - event.current_participants;
                  const isFull = spotsLeft <= 0;
                  const { date, time } = formatDate(event.event_date, isArabic);

                  return (
                    <div
                      key={event.id}
                      className="bg-background-50 border border-background-200/70 rounded-lg overflow-hidden group transition-all duration-300 hover:border-primary-200"
                      style={{ animation: `fadeInUp 0.5s ease-out ${idx * 0.08}s both` }}
                    >
                      {/* Image */}
                      <div className="relative h-52 overflow-hidden">
                        <img
                          src={event.image_url}
                          alt={isArabic ? event.title_ar : event.title_en}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                        {/* Countdown Badge */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                          <CountdownBlock targetDate={event.event_date} />
                        </div>

                        {/* Spots Badge */}
                        <div className="absolute bottom-3 left-3">
                          {isFull ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-accent-500/90 text-background-50 text-xs font-label font-semibold rounded-full backdrop-blur-sm">
                              <i className="ri-close-circle-line" />
                              {t('events_full')}
                            </span>
                          ) : spotsLeft <= 5 ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-accent-500/90 text-background-50 text-xs font-label font-semibold rounded-full backdrop-blur-sm animate-pulse">
                              <i className="ri-fire-line" />
                              {isArabic ? `آخر ${spotsLeft} أماكن!` : `Last ${spotsLeft} spots!`}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-background-950/70 text-background-50 text-xs font-body rounded-full backdrop-blur-sm">
                              {spotsLeft} {t('spots_left')}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-5">
                        <h3 className="text-base font-heading font-bold text-foreground-950 mb-2 line-clamp-2">
                          {isArabic ? event.title_ar : event.title_en}
                        </h3>
                        <p className="text-xs text-foreground-500 font-body line-clamp-2 mb-4">
                          {isArabic ? event.description_ar : event.description_en}
                        </p>

                        <div className="space-y-2 mb-5">
                          <div className="flex items-center gap-2 text-xs">
                            <span className="w-6 h-6 flex items-center justify-center flex-shrink-0 text-primary-500">
                              <i className="ri-calendar-event-line" />
                            </span>
                            <span className="text-foreground-600 font-body">
                              <span className="font-medium text-foreground-900">{date}</span>
                              <span className="mx-1.5 text-foreground-300">|</span>
                              {time}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-xs">
                            <span className="w-6 h-6 flex items-center justify-center flex-shrink-0 text-secondary-500">
                              <i className="ri-map-pin-line" />
                            </span>
                            <span className="text-foreground-600 font-body">
                              {isArabic ? event.location_ar : event.location_en}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-xs">
                            <span className="w-6 h-6 flex items-center justify-center flex-shrink-0 text-accent-500">
                              <i className="ri-user-line" />
                            </span>
                            <span className="text-foreground-600 font-body">
                              {event.current_participants} / {event.max_participants} {isArabic ? 'مسجل' : 'registered'}
                            </span>
                          </div>
                        </div>

                        {/* Action */}
                        {isFull ? (
                          <div className="flex items-center justify-center gap-2 w-full py-2.5 bg-background-100 text-foreground-400 text-sm font-label font-semibold rounded-md cursor-not-allowed">
                            <i className="ri-close-circle-line" />
                            {t('events_full')}
                          </div>
                        ) : (
                          <button
                            onClick={() => setSelectedEvent(event)}
                            className="flex items-center justify-center gap-2 w-full py-2.5 bg-primary-500 text-background-50 text-sm font-label font-semibold rounded-md hover:bg-primary-600 active:scale-[0.98] transition-all duration-200 whitespace-nowrap cursor-pointer"
                          >
                            <i className="ri-user-add-line" />
                            {t('register_now')}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {upcomingEvents.length === 0 && (
                <div className="text-center py-16">
                  <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-background-100 mb-4">
                    <i className="ri-calendar-event-line text-2xl text-foreground-300" />
                  </div>
                  <p className="text-sm text-foreground-500 font-body">
                    {isArabic ? 'مافيش فعاليات قادمة حاليًا — تابعنا عشان تعرف أول بأول!' : 'No upcoming events right now — follow us to be first to know!'}
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* ── Past Events ── */}
      {!loading && !error && pastEvents.length > 0 && (
        <section className="py-14 md:py-20 bg-background-100">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="mb-10 md:mb-14">
              <span className="inline-block px-3 py-1 bg-secondary-100 text-secondary-700 text-xs font-label font-semibold rounded-full mb-3">
                {t('events_past')}
              </span>
              <h2 className="text-2xl md:text-4xl font-heading font-bold text-foreground-950">
                {isArabic ? 'ذكريات حلوة — فعاليات السنة اللي فاتت' : 'Sweet Memories — Past Events'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pastEvents.map((event, idx) => {
                const { date } = formatDate(event.event_date, isArabic);

                return (
                  <div
                    key={event.id}
                    className="bg-background-50 border border-background-200/70 rounded-lg overflow-hidden group opacity-80 hover:opacity-100 transition-opacity duration-300"
                    style={{ animation: `fadeInUp 0.5s ease-out ${idx * 0.08}s both` }}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={event.image_url}
                        alt={isArabic ? event.title_ar : event.title_en}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute top-3 right-3">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-background-950/70 text-background-50/80 text-xs font-body rounded-full backdrop-blur-sm">
                          <i className="ri-check-double-line" />
                          {t('events_closed')}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-3">
                        <span className="text-background-50/90 text-xs font-body backdrop-blur-sm">
                          {event.current_participants} {isArabic ? 'حضروا' : 'attended'}
                        </span>
                      </div>
                    </div>

                    <div className="p-5">
                      <h3 className="text-sm font-heading font-bold text-foreground-900 mb-1 line-clamp-1">
                        {isArabic ? event.title_ar : event.title_en}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-foreground-400 font-body">
                        <i className="ri-calendar-line" />
                        <span>{date}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <img
          src="https://readdy.ai/api/search-image?query=Exciting%20party%20atmosphere%20with%20golden%20confetti%20and%20warm%20string%20lights%20dark%20atmospheric%20background%20crowd%20celebrating%20hands%20raised%20colorful%20vibrant%20energy%20cinematic%20event%20photography%20rich%20warm%20amber%20tones%20festive%20mood&width=1920&height=600&seq=events-cta-bg-01&orientation=landscape"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl md:text-4xl font-heading font-bold text-background-50 mb-4">
            {isArabic ? 'عايز تكون أول من يعرف؟' : 'Want to be the first to know?'}
          </h2>
          <p className="text-sm md:text-base text-background-50/80 font-body max-w-md mx-auto mb-8">
            {isArabic
              ? 'تابعنا على السوشيال ميديا عشان تعرف الفعاليات الجديدة أول بأول — وأضفنا للمفضلة!'
              : 'Follow us on social media to know about new events first — and bookmark us!'}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-background-50/10 backdrop-blur-sm text-background-50 border border-background-50/30 text-sm font-label font-semibold rounded-md hover:bg-background-50/20 transition-colors whitespace-nowrap cursor-pointer"
            >
              <i className="ri-facebook-fill" />
              Facebook
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-background-50/10 backdrop-blur-sm text-background-50 border border-background-50/30 text-sm font-label font-semibold rounded-md hover:bg-background-50/20 transition-colors whitespace-nowrap cursor-pointer"
            >
              <i className="ri-instagram-line" />
              Instagram
            </a>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 text-background-50 text-sm font-label font-semibold rounded-md hover:bg-primary-600 transition-colors whitespace-nowrap cursor-pointer"
            >
              <i className="ri-restaurant-line" />
              {isArabic ? 'اطلب دلوقتي' : 'Order Now'}
            </Link>
          </div>
        </div>
      </section>

      {/* ── Registration Modal ── */}
      {selectedEvent && (
        <RegistrationModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
          onSuccess={handleRegistrationSuccess}
        />
      )}

      {/* ── Keyframes ── */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <Footer />
    </div>
  );
}