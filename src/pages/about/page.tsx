import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { getWebPageSchema } from '@/seo/schemas';

const aboutGalleryImages = [
  {
    id: 'gallery-01',
    image: 'https://readdy.ai/api/search-image?query=Warm%20cozy%20Middle%20Eastern%20restaurant%20interior%20with%20rustic%20exposed%20brick%20walls%20warm%20pendant%20amber%20lighting%20wooden%20tables%20with%20traditional%20arabesque%20tile%20patterns%20comfortable%20dining%20atmosphere%20rich%20textures%20vibrant%20atmosphere%20editorial%20interior%20photography%20dark%20warm%20tones%20inviting%20space&width=800&height=600&seq=about-gallery-01&orientation=landscape',
    title_ar: 'صالة الطعام الرئيسية',
    title_en: 'Main Dining Hall',
  },
  {
    id: 'gallery-02',
    image: 'https://readdy.ai/api/search-image?query=Professional%20commercial%20kitchen%20with%20stainless%20steel%20counters%20busy%20chefs%20preparing%20fried%20chicken%20golden%20crispy%20chicken%20pieces%20on%20trays%20warm%20lighting%20steam%20rising%20clean%20organized%20workspace%20editorial%20kitchen%20photography%20warm%20amber%20tones%20professional%20atmosphere&width=800&height=600&seq=about-gallery-02&orientation=landscape',
    title_ar: 'المطبخ — حيث يحدث السحر',
    title_en: 'The Kitchen — Where Magic Happens',
  },
  {
    id: 'gallery-03',
    image: 'https://readdy.ai/api/search-image?query=Restaurant%20exterior%20front%20entrance%20at%20night%20warm%20glowing%20golden%20signage%20welcoming%20entrance%20string%20lights%20Middle%20Eastern%20restaurant%20facade%20modern%20elegant%20design%20warm%20evening%20sky%20editorial%20architecture%20photography%20inviting%20atmosphere&width=800&height=600&seq=about-gallery-03&orientation=landscape',
    title_ar: 'واجهة المطعم ليلاً',
    title_en: 'Restaurant Front at Night',
  },
  {
    id: 'gallery-04',
    image: 'https://readdy.ai/api/search-image?query=Close%20up%20overhead%20shot%20of%20chef%20hands%20seasoning%20raw%20chicken%20pieces%20with%20aromatic%20spice%20blend%20on%20dark%20wooden%20cutting%20board%20rustic%20kitchen%20warm%20dramatic%20lighting%20editorial%20food%20preparation%20photography%20rich%20colors%20authentic%20cooking%20scene&width=800&height=600&seq=about-gallery-04&orientation=landscape',
    title_ar: 'تحضير التتبيلة السرية',
    title_en: 'Preparing the Secret Marinade',
  },
  {
    id: 'gallery-05',
    image: 'https://readdy.ai/api/search-image?query=Family%20dining%20table%20with%20multiple%20plates%20of%20crispy%20fried%20chicken%20golden%20fries%20salads%20and%20drinks%20happy%20family%20enjoying%20meal%20together%20warm%20restaurant%20setting%20festive%20atmosphere%20editorial%20lifestyle%20photography%20warm%20tones&width=800&height=600&seq=about-gallery-05&orientation=landscape',
    title_ar: 'وليمة عائلية',
    title_en: 'Family Feast',
  },
  {
    id: 'gallery-06',
    image: 'https://readdy.ai/api/search-image?query=Nile%20River%20corniche%20view%20at%20sunset%20from%20restaurant%20window%20golden%20hour%20warm%20light%20reflecting%20on%20water%20outdoor%20seating%20area%20with%20string%20lights%20peaceful%20atmosphere%20Egyptian%20riverside%20view%20editorial%20photography%20warm%20amber%20tones&width=800&height=600&seq=about-gallery-06&orientation=landscape',
    title_ar: 'منظر النيل من المطعم',
    title_en: 'Nile View from the Restaurant',
  },
];

const aboutValues = [
  {
    icon: 'ri-plant-line',
    color: 'bg-primary-100 text-primary-700',
  },
  {
    icon: 'ri-bookmark-3-line',
    color: 'bg-accent-100 text-accent-700',
  },
  {
    icon: 'ri-fire-line',
    color: 'bg-accent-100 text-accent-700',
  },
  {
    icon: 'ri-vip-crown-line',
    color: 'bg-primary-100 text-primary-700',
  },
];

export default function AboutPage() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';

  const webPageLD = JSON.stringify(
    getWebPageSchema(
      isArabic ? 'عن دجاج يونس — قصتنا من الكورنيش قنا' : 'About Dagag Younes — Our Story from Corniche Qena',
      isArabic
        ? 'تعرف على قصة مطعم دجاج يونس من قلب الكورنيش في قنا. مطعم عائلي يقدم ألذ دجاج مقرمش منذ 2010 — الجودة، الشغف، والطعم الملكي.'
        : 'Discover the story of Dagag Younes from the heart of the Corniche in Qena. A family restaurant serving the crispiest chicken since 2010 — quality, passion, and royal taste.',
      '/about',
    ),
  );

  return (
    <div className="min-h-screen bg-background-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: webPageLD }} />
      <Navbar />

      {/* ── Hero Section ── */}
      <section className="relative h-[380px] md:h-[500px] w-full overflow-hidden">
        <img
          src="https://readdy.ai/api/search-image?query=Warm%20inviting%20Middle%20Eastern%20restaurant%20interior%20at%20golden%20hour%20sunlight%20streaming%20through%20large%20windows%20rustic%20brick%20walls%20warm%20amber%20tones%20rich%20textures%20wooden%20furniture%20cozy%20elegant%20atmosphere%20editorial%20interior%20photography%20atmospheric%20shot&width=1920&height=900&seq=about-hero-01&orientation=landscape"
          alt={isArabic ? 'دجاج يونس — عن المطعم' : 'Dagag Younes — About'}
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/55" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <span className="inline-block px-4 py-1.5 bg-primary-500/90 text-background-50 text-xs font-label font-semibold rounded-full mb-4 backdrop-blur-sm">
            {isArabic ? 'من نحن' : 'Who We Are'}
          </span>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-background-50">
            {isArabic ? 'قصة بدأت من قلب الكورنيش' : 'A Story That Began on the Corniche'}
          </h1>
          <p className="mt-4 text-sm md:text-base text-background-50/80 font-body max-w-xl">
            {isArabic
              ? 'تعرف على الحكاية وراء أشهى دجاج مقرمش في قنا — من أول فرخة لحد ما بقينا أسطورة'
              : 'Discover the tale behind the crispiest chicken in Qena — from one chicken to a legend in the making'}
          </p>
        </div>
      </section>

      {/* ── Story Section ── */}
      <section className="bg-background-50 py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            {/* Story Image */}
            <div className="w-full lg:w-1/2">
              <div className="relative rounded-lg overflow-hidden">
                <img
                  src="https://readdy.ai/api/search-image?query=Middle%20Eastern%20man%20in%20chef%20apron%20standing%20proudly%20in%20warm%20rustic%20restaurant%20kitchen%20environment%20soft%20natural%20window%20light%20warm%20amber%20tones%20gentle%20smile%20confident%20pose%20authentic%20atmosphere%20editorial%20portrait%20photography&width=800&height=700&seq=about-younes-01&orientation=portrait"
                  alt={isArabic ? 'يونس — المؤسس' : 'Younes — The Founder'}
                  className="w-full h-[350px] md:h-[450px] object-cover object-top rounded-lg"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-background-950/70 backdrop-blur-sm rounded-md px-4 py-3 text-center">
                  <span className="text-background-50 text-sm font-heading font-bold">
                    {isArabic ? 'يونس — المؤسس' : 'Younes — The Founder'}
                  </span>
                  <span className="block text-primary-300 text-xs font-body mt-0.5">
                    {isArabic ? 'منذ 2010' : 'Since 2010'}
                  </span>
                </div>
              </div>
            </div>

            {/* Story Text */}
            <div className="w-full lg:w-1/2">
              <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-xs font-label font-semibold rounded-full mb-4">
                {t('our_story')}
              </span>
              <h2 className="text-2xl md:text-4xl font-heading font-bold text-foreground-950 mb-3">
                {t('about_story_headline')}
              </h2>
              <p className="text-sm text-foreground-500 font-body mb-4">
                {t('about_story_subtitle')}
              </p>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-1 flex-shrink-0 bg-primary-400 rounded-full" />
                  <p className="text-sm text-foreground-700 font-body leading-relaxed">
                    {t('about_story_p1')}
                  </p>
                </div>
                <div className="flex gap-4">
                  <div className="w-1 flex-shrink-0 bg-accent-400 rounded-full" />
                  <p className="text-sm text-foreground-700 font-body leading-relaxed">
                    {t('about_story_p2')}
                  </p>
                </div>
                <div className="flex gap-4">
                  <div className="w-1 flex-shrink-0 bg-primary-400 rounded-full" />
                  <p className="text-sm text-foreground-700 font-body leading-relaxed">
                    {t('about_story_p3')}
                  </p>
                </div>
              </div>

              <Link
                to="/menu"
                className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-primary-500 text-background-50 text-sm font-label font-semibold rounded-md hover:bg-primary-600 transition-colors whitespace-nowrap cursor-pointer"
              >
                {isArabic ? 'اطلع على المنيو' : 'Browse Our Menu'}
                <i className="ri-arrow-left-line" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Values Section ── */}
      <section className="bg-background-100 py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-10 md:mb-14">
            <h2 className="text-2xl md:text-4xl font-heading font-bold text-foreground-950 mb-3">
              {t('about_values_title')}
            </h2>
            <p className="text-sm text-foreground-500 font-body max-w-lg mx-auto">
              {t('about_values_subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="bg-background-50 rounded-lg p-6 border border-background-200/70 hover:border-primary-200 transition-all duration-200 group cursor-default"
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${aboutValues[n - 1].color}`}>
                  <i className={`${aboutValues[n - 1].icon} text-lg`} />
                </div>
                <h4 className="text-base font-heading font-bold text-foreground-950 mb-2">
                  {t(`about_value_${n}_title`)}
                </h4>
                <p className="text-xs text-foreground-500 font-body leading-relaxed">
                  {t(`about_value_${n}_desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery Section ── */}
      <section className="bg-background-50 py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-10 md:mb-14">
            <h2 className="text-2xl md:text-4xl font-heading font-bold text-foreground-950 mb-3">
              {t('about_gallery_title')}
            </h2>
            <p className="text-sm text-foreground-500 font-body max-w-lg mx-auto">
              {t('about_gallery_subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {aboutGalleryImages.map((img, idx) => (
              <div
                key={img.id}
                className="group relative rounded-lg overflow-hidden cursor-pointer"
              >
                <div className="w-full h-[240px] md:h-[280px]">
                  <img
                    src={img.image}
                    alt={isArabic ? img.title_ar : img.title_en}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="text-background-50 text-sm font-heading font-bold">
                    {isArabic ? img.title_ar : img.title_en}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Map + Contact Info Section ── */}
      <section className="bg-background-100 py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-10 md:mb-14">
            <h2 className="text-2xl md:text-4xl font-heading font-bold text-foreground-950 mb-3">
              {t('about_map_title')}
            </h2>
            <p className="text-sm text-foreground-500 font-body max-w-lg mx-auto">
              {t('about_map_subtitle')}
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Map */}
            <div className="w-full lg:w-2/3">
              <div className="rounded-lg overflow-hidden border border-background-200/70 h-[350px] md:h-[450px]">
                <iframe
                  title={isArabic ? 'موقع دجاج يونس' : 'Dagag Younes Location'}
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.5!2d32.7268!3d26.1685!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDEwJzA2LjYiTiAzMsKwNDMnMzYuNSJF!5e0!3m2!1sar!2seg!4v1690000000000!5m2!1sar!2seg&q=Corniche+Qena+Egypt"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Contact Info Sidebar */}
            <div className="w-full lg:w-1/3">
              <div className="bg-background-50 rounded-lg border border-background-200/70 p-6 h-full flex flex-col gap-5">
                <div>
                  <h3 className="text-lg font-heading font-bold text-foreground-950 mb-1">
                    {isArabic ? 'معلومات التواصل' : 'Contact Info'}
                  </h3>
                  <p className="text-xs text-foreground-400 font-body">
                    {isArabic ? 'زورونا أو اتصلوا بينا — دايمًا موجودين' : 'Visit or call us — we are always here'}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-md bg-primary-100 flex items-center justify-center flex-shrink-0">
                      <i className="ri-map-pin-line text-primary-600" />
                    </div>
                    <div>
                      <p className="text-xs font-label font-semibold text-foreground-950">
                        {t('location')}
                      </p>
                      <p className="text-xs text-foreground-500 font-body leading-relaxed mt-0.5">
                        {isArabic
                          ? 'شارع الكورنيش، بجوار مكتبة مصر العامة، قنا، مصر'
                          : 'Corniche St., next to Misr Public Library, Qena, Egypt'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-md bg-accent-100 flex items-center justify-center flex-shrink-0">
                      <i className="ri-phone-line text-accent-600" />
                    </div>
                    <div>
                      <p className="text-xs font-label font-semibold text-foreground-950">
                        {isArabic ? 'الهاتف' : 'Phone'}
                      </p>
                      <a href="tel:+201234567890" className="text-xs text-foreground-500 font-body hover:text-primary-600 transition-colors mt-0.5 block whitespace-nowrap">
                        0123 456 7890
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-md bg-accent-100 flex items-center justify-center flex-shrink-0">
                      <i className="ri-mail-line text-accent-600" />
                    </div>
                    <div>
                      <p className="text-xs font-label font-semibold text-foreground-950">
                        {t('email')}
                      </p>
                      <a href="mailto:hello@dagagyounes.com" className="text-xs text-foreground-500 font-body hover:text-primary-600 transition-colors mt-0.5 block whitespace-nowrap">
                        hello@dagagyounes.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-md bg-primary-100 flex items-center justify-center flex-shrink-0">
                      <i className="ri-time-line text-primary-600" />
                    </div>
                    <div>
                      <p className="text-xs font-label font-semibold text-foreground-950">
                        {t('working_hours')}
                      </p>
                      <div className="text-xs text-foreground-500 font-body mt-0.5 space-y-1">
                        <p>
                          <span className="text-foreground-700 font-medium">
                            {isArabic ? 'السبت — الخميس:' : 'Sat — Thu:'}
                          </span>{' '}
                          {isArabic ? '12:00 ظ — 2:00 ص' : '12 PM — 2 AM'}
                        </p>
                        <p>
                          <span className="text-foreground-700 font-medium">
                            {isArabic ? 'الجمعة:' : 'Friday:'}
                          </span>{' '}
                          {isArabic ? '2:00 ظ — 2:00 ص' : '2 PM — 2 AM'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="mt-auto pt-4 border-t border-background-200/70">
                  <p className="text-xs font-label font-semibold text-foreground-700 mb-3">
                    {isArabic ? 'تابعنا على' : 'Follow Us'}
                  </p>
                  <div className="flex items-center gap-3">
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="w-9 h-9 flex items-center justify-center rounded-md bg-background-100 text-foreground-600 hover:bg-primary-500 hover:text-background-50 transition-colors"
                      aria-label="Facebook"
                    >
                      <i className="ri-facebook-fill text-sm" />
                    </a>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="w-9 h-9 flex items-center justify-center rounded-md bg-background-100 text-foreground-600 hover:bg-primary-500 hover:text-background-50 transition-colors"
                      aria-label="Instagram"
                    >
                      <i className="ri-instagram-line text-sm" />
                    </a>
                    <a
                      href="https://wa.me/201234567890"
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      className="w-9 h-9 flex items-center justify-center rounded-md bg-background-100 text-foreground-600 hover:bg-primary-500 hover:text-background-50 transition-colors"
                      aria-label="WhatsApp"
                    >
                      <i className="ri-whatsapp-line text-sm" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact Form Section ── */}
      <section className="bg-background-50 py-14 md:py-20">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <div className="text-center mb-10 md:mb-14">
            <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-xs font-label font-semibold rounded-full mb-3">
              {t('contact_us')}
            </span>
            <h2 className="text-2xl md:text-4xl font-heading font-bold text-foreground-950 mb-3">
              {isArabic ? 'ابعتلنا رسالة' : 'Send Us a Message'}
            </h2>
            <p className="text-sm text-foreground-500 font-body max-w-lg mx-auto">
              {isArabic
                ? 'عندك اقتراح، شكوى، أو عايز تحجز فعالية خاصة؟ ابعتلنا وهنرد عليك في أسرع وقت'
                : 'Got a suggestion, complaint, or want to book a private event? Drop us a line and we\'ll get back to you ASAP'}
            </p>
          </div>

          <form
            action="https://readdy.ai/api/form/d9c25ak8cd94roe67l5g"
            method="POST"
            encType="application/x-www-form-urlencoded"
            data-readdy-form=""
            className="bg-background-50 rounded-lg border border-background-200/70 p-6 md:p-8 space-y-5"
          >
            {/* Honeypot */}
            <div style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}>
              <input type="text" name="website_alt" tabIndex={-1} autoComplete="off" aria-hidden="true" readOnly />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-sender-name" className="block text-sm font-label font-medium text-foreground-700 mb-1.5">
                  {isArabic ? 'الاسم الكامل' : 'Full Name'} <span className="text-accent-500">*</span>
                </label>
                <input
                  id="contact-sender-name"
                  type="text"
                  name="sender_name"
                  required
                  className="w-full px-4 py-2.5 bg-background-50 border border-background-300 rounded-md text-sm font-body text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
                  placeholder={isArabic ? 'محمد أحمد' : 'Mohamed Ahmed'}
                />
              </div>

              <div>
                <label htmlFor="contact-sender-email" className="block text-sm font-label font-medium text-foreground-700 mb-1.5">
                  {isArabic ? 'البريد الإلكتروني' : 'Email'} <span className="text-accent-500">*</span>
                </label>
                <input
                  id="contact-sender-email"
                  type="email"
                  name="sender_email"
                  required
                  className="w-full px-4 py-2.5 bg-background-50 border border-background-300 rounded-md text-sm font-body text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
                  placeholder="hello@example.com"
                  dir="ltr"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-sender-phone" className="block text-sm font-label font-medium text-foreground-700 mb-1.5">
                  {isArabic ? 'رقم الهاتف' : 'Phone Number'}
                </label>
                <div className="flex items-center border border-background-300 rounded-md overflow-hidden focus-within:ring-2 focus-within:border-primary-400 focus-within:ring-primary-100 transition-all">
                  <span className="px-3 py-2.5 bg-background-100 text-sm font-body text-foreground-500 border-r border-background-300 whitespace-nowrap">+20</span>
                  <input
                    id="contact-sender-phone"
                    type="tel"
                    name="sender_phone"
                    className="flex-1 px-4 py-2.5 bg-background-50 text-sm font-body text-foreground-900 placeholder:text-foreground-400 focus:outline-none"
                    placeholder="01001234567"
                    maxLength={11}
                    dir="ltr"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-label font-medium text-foreground-700 mb-1.5">
                  {isArabic ? 'الموضوع' : 'Subject'} <span className="text-accent-500">*</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  required
                  className="w-full px-4 py-2.5 bg-background-50 border border-background-300 rounded-md text-sm font-body text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all"
                  placeholder={isArabic ? 'استفسار عن طلب...' : 'Order inquiry...'}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-body" className="block text-sm font-label font-medium text-foreground-700 mb-1.5">
                {isArabic ? 'الرسالة' : 'Message'} <span className="text-accent-500">*</span>
              </label>
              <textarea
                id="contact-body"
                name="body"
                required
                maxLength={500}
                rows={5}
                className="w-full px-4 py-2.5 bg-background-50 border border-background-300 rounded-md text-sm font-body text-foreground-900 placeholder:text-foreground-400 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all resize-none"
                placeholder={isArabic ? 'اكتب رسالتك هنا...' : 'Write your message here...'}
              />
              <p className="text-xs text-foreground-400 font-body mt-1 text-left" dir="ltr">500 {isArabic ? 'حرف كحد أقصى' : 'characters max'}</p>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 bg-primary-500 text-background-50 text-sm font-label font-semibold rounded-md hover:bg-primary-600 active:scale-[0.98] transition-all duration-200 whitespace-nowrap cursor-pointer"
              >
                <span className="flex items-center justify-center gap-2">
                  <i className="ri-send-plane-line" />
                  {isArabic ? 'إرسال الرسالة' : 'Send Message'}
                </span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* ── CTA Section ── */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <img
          src="https://readdy.ai/api/search-image?query=Overhead%20view%20of%20beautifully%20plated%20crispy%20fried%20chicken%20dishes%20on%20dark%20rustic%20table%20scattered%20fresh%20herbs%20warm%20dramatic%20lighting%20rich%20amber%20and%20golden%20tones%20cinematic%20food%20photography%20dark%20moody%20background%20appetizing%20presentation&width=1920&height=600&seq=about-cta-bg-01&orientation=landscape"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl md:text-4xl font-heading font-bold text-background-50 mb-4">
            {isArabic ? 'مستني إيه؟ تعالَ دوّق الملوك!' : 'What are you waiting for? Come taste royalty!'}
          </h2>
          <p className="text-sm md:text-base text-background-50/80 font-body max-w-md mx-auto mb-8">
            {isArabic
              ? 'اطلب أونلاين وخلي الدجاج الذهبي يوصل لعند الباب — أو تعالَ زورنا على الكورنيش'
              : 'Order online and let the golden chicken arrive at your door — or come visit us on the Corniche'}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/menu"
              className="px-8 py-3.5 bg-primary-500 text-background-50 text-sm font-label font-semibold rounded-md hover:bg-primary-600 transition-colors whitespace-nowrap cursor-pointer"
            >
              {isArabic ? 'اطلب دلوقتي' : 'Order Now'}
            </Link>
            <a
              href="https://wa.me/201234567890"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="px-8 py-3.5 bg-background-50/10 backdrop-blur-sm text-background-50 border border-background-50/30 text-sm font-label font-semibold rounded-md hover:bg-background-50/20 transition-colors whitespace-nowrap cursor-pointer"
            >
              <i className="ri-whatsapp-line mr-2" />
              {isArabic ? 'واتساب' : 'WhatsApp'}
            </a>
          </div>
        </div>
      </section>

      {/* ── Animations ── */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>

      <Footer />
    </div>
  );
}