import { useTranslation } from 'react-i18next';
import { testimonials } from '@/mocks/testimonials';

export default function Testimonials() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';

  return (
    <section className="py-14 md:py-20 bg-background-100">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-14">
          <span className="inline-block px-3 py-1 bg-accent-100 text-accent-700 text-xs font-label font-semibold rounded-full mb-4">
            {isArabic ? 'التقييمات' : 'Testimonials'}
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground-950">
            {t('testimonials_title')}
          </h2>
          <p className="mt-3 text-sm md:text-base text-foreground-600 font-body max-w-xl mx-auto">
            {t('testimonials_subtitle')}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((tItem) => (
            <div
              key={tItem.id}
              className="group bg-background-50 rounded-lg p-5 border border-background-200/70 hover:border-background-300/60 hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              {/* Header: avatar + name + stars */}
              <div className="flex items-start gap-3.5 mb-4">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border-2 border-background-100">
                  <img
                    src={tItem.avatar_url}
                    alt={isArabic ? tItem.name_ar : tItem.name_en}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Name + Stars */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-heading font-bold text-foreground-950 truncate">
                    {isArabic ? tItem.name_ar : tItem.name_en}
                  </h3>
                  <div className="flex items-center gap-1 mt-1">
                    {/* Stars */}
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <i
                          key={star}
                          className={`text-xs ${
                            star <= tItem.rating
                              ? 'ri-star-fill text-accent-500'
                              : 'ri-star-fill text-background-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-label font-semibold text-accent-600 ml-1">
                      {tItem.rating}.0
                    </span>
                  </div>
                </div>

                {/* Date */}
                <span className="text-xs text-foreground-400 font-body whitespace-nowrap flex-shrink-0 mt-0.5">
                  {isArabic ? tItem.date_ar : tItem.date_en}
                </span>
              </div>

              {/* Review text */}
              <p className="text-sm text-foreground-600 font-body leading-relaxed flex-1 line-clamp-5">
                {isArabic ? tItem.review_ar : tItem.review_en}
              </p>

              {/* Dish tag */}
              {tItem.dish_ar && (
                <div className="mt-4 pt-3 border-t border-background-100">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-background-100 rounded-full text-xs font-body text-foreground-500">
                    <i className="ri-restaurant-line text-xs text-primary-500" />
                    {isArabic ? tItem.dish_ar : tItem.dish_en}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Google CTA */}
        <div className="text-center mt-10">
          <a
            href="https://g.page/r/your-google-place-id"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 bg-background-50 border border-background-200/70 rounded-md text-sm font-label font-semibold text-foreground-700 hover:text-foreground-950 hover:border-background-300 transition-all duration-200 whitespace-nowrap cursor-pointer"
          >
            <i className="ri-google-fill text-lg text-accent-500" />
            {t('testimonials_google_cta')}
          </a>
        </div>
      </div>
    </section>
  );
}