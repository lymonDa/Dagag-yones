import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useScrollPosition } from '@/hooks/useScrollPosition';

export default function Hero() {
  const { t, i18n } = useTranslation();
  const { scrollY } = useScrollPosition();
  const isArabic = i18n.language === 'ar';

  const parallaxY = scrollY * 0.4;
  const contentY = scrollY * 0.15;

  return (
    <section className="relative h-screen min-h-[650px] overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{ transform: `translateY(${parallaxY}px)` }}
      >
        <img
          src="https://readdy.ai/api/search-image?query=Crispy%20golden%20fried%20chicken%20pieces%20on%20a%20dark%20charcoal%20grill%20surface%2C%20dramatic%20side%20lighting%20creating%20strong%20shadows%20and%20warm%20amber%20highlights%2C%20wisps%20of%20smoke%20rising%20through%20the%20scene%2C%20rustic%20Egyptian%20street%20food%20aesthetic%20with%20rich%20textures%2C%20crispy%20skin%20details%20with%20charred%20edges%2C%20dark%20moody%20atmosphere%20with%20dramatic%20contrast%2C%20cinematic%20composition%2C%20warm%20golden%20and%20charcoal%20color%20palette%2C%20no%20modern%20elements%2C%20traditional%20cooking%20vibe&width=1920&height=1200&seq=hero-bg-younes&orientation=landscape"
          alt="دجاج يونس المقرمش"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/70" />

      {/* Content */}
      <div
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 md:px-6"
        style={{ transform: `translateY(${contentY}px)` }}
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary-500/90 backdrop-blur-sm rounded-full mb-6 md:mb-8">
          <span className="w-2 h-2 bg-background-50 rounded-full animate-pulse" />
          <span className="text-xs md:text-sm font-label font-semibold text-background-50 whitespace-nowrap">
            {isArabic ? 'التوصيل متاح 24/7' : '24/7 Delivery Available'}
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-heading font-bold text-background-50 leading-tight max-w-3xl">
          {isArabic ? 'طعم الملوك' : 'Taste of Kings'}
        </h1>

        {/* Subtitle */}
        <p className="mt-4 md:mt-6 text-base md:text-xl text-background-50/80 font-body max-w-xl leading-relaxed">
          {isArabic
            ? 'دجاج مقرمش بوصفة يونس السرية — من قلب الكورنيش في قنا إلى باب بيتك، حار وطازج دايمًا'
            : 'Crispy chicken with Younes secret recipe — from the heart of the Qena Corniche to your doorstep, always hot and fresh'}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mt-8 md:mt-10">
          <Link
            to="/menu"
            className="w-full sm:w-auto px-8 py-3.5 bg-primary-500 text-background-50 text-sm md:text-base font-label font-semibold rounded-md hover:bg-primary-600 active:scale-[0.97] transition-all duration-200 whitespace-nowrap cursor-pointer"
          >
            {isArabic ? 'اطلب الآن 🍗' : 'Order Now 🍗'}
          </Link>
          <Link
            to="/events"
            className="w-full sm:w-auto px-7 py-3.5 bg-accent-500/20 border border-accent-400/30 text-accent-200 text-sm md:text-base font-label font-semibold rounded-md hover:bg-accent-500/30 hover:border-accent-400/50 active:scale-[0.97] transition-all duration-200 whitespace-nowrap cursor-pointer backdrop-blur-sm"
          >
            <span className="flex items-center gap-2">
              <i className="ri-calendar-event-line text-base" />
              {isArabic ? 'الفعاليات' : 'Events'}
            </span>
          </Link>
          <Link
            to="/about"
            className="w-full sm:w-auto px-8 py-3.5 border-2 border-background-50/30 text-background-50 text-sm md:text-base font-label font-semibold rounded-md hover:bg-background-50/10 active:scale-[0.97] transition-all duration-200 whitespace-nowrap cursor-pointer"
          >
            {isArabic ? 'تعرف علينا' : 'About Us'}
          </Link>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs text-background-50/60 font-label">
            {isArabic ? 'اسحب للأسفل' : 'Scroll Down'}
          </span>
          <span className="w-6 h-10 rounded-full border-2 border-background-50/30 flex items-start justify-center pt-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-background-50/70 animate-pulse" />
          </span>
        </div>
      </div>
    </section>
  );
}