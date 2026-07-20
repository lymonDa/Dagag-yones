import { useEffect, useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';

interface StatItem {
  icon: string;
  value: number;
  suffix: string;
  label_ar: string;
  label_en: string;
}

const stats: StatItem[] = [
  { icon: 'ri-star-fill', value: 4.8, suffix: '', label_ar: 'تقييم جوجل', label_en: 'Google Rating' },
  { icon: 'ri-chat-3-line', value: 2500, suffix: '+', label_ar: 'تقييم', label_en: 'Reviews' },
  { icon: 'ri-timer-flash-line', value: 15, suffix: '+', label_ar: 'سنوات الخبرة', label_en: 'Years Experience' },
  { icon: 'ri-emotion-happy-line', value: 50000, suffix: '+', label_ar: 'عميل سعيد', label_en: 'Happy Customers' },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;

          const duration = 2000;
          const startTime = performance.now();

          const animate = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            setCount(Math.floor(eased * target));

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  const formatValue = (val: number, t: number): string => {
    if (t === 4.8) return (Math.min(val, t) / 10).toFixed(1);
    if (t >= 1000) {
      if (val < t) return Math.floor(val).toLocaleString();
      return t.toLocaleString();
    }
    return Math.floor(val).toString();
  };

  return (
    <span ref={ref}>
      {formatValue(count, target)}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const { i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';

  return (
    <section className="relative -mt-20 z-20 pb-14">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="relative bg-background-50 rounded-lg px-5 py-7 text-center group hover:-translate-y-1 transition-transform duration-300"
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-100 text-primary-500 mb-4 group-hover:bg-primary-500 group-hover:text-background-50 transition-colors duration-300">
                <i className={`${stat.icon} text-lg`} />
              </div>

              {/* Value */}
              <p className="text-2xl md:text-3xl font-heading font-bold text-foreground-950 tracking-tight">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </p>

              {/* Label */}
              <p className="mt-1 text-xs md:text-sm text-foreground-600 font-body">
                {isArabic ? stat.label_ar : stat.label_en}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}