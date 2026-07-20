import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const quickLinks = [
  { path: '/', label: 'الرئيسية', label_en: 'Home' },
  { path: '/menu', label: 'المنيو', label_en: 'Menu' },
  { path: '/events', label: 'الفعاليات', label_en: 'Events' },
  { path: '/about', label: 'عن المطعم', label_en: 'About' },
  { path: '/cart', label: 'السلة', label_en: 'Cart' },
];

export default function Footer() {
  const { i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';

  return (
    <footer className="bg-secondary-500 text-background-50">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="text-2xl font-heading font-bold tracking-tight whitespace-nowrap">
              دجاج يونس
            </Link>
            <p className="mt-4 text-sm text-secondary-200 leading-relaxed">
              {isArabic
                ? 'طعم الملوك من قلب الكورنيش — نقدم أشهى أطباق الدجاج المقرمش بوصفاتنا السرية وجودة لا تُضاهى منذ 2010.'
                : 'The taste of kings from the heart of the Corniche — serving the most delicious crispy chicken dishes with our secret recipes and unmatched quality since 2010.'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-heading font-bold text-background-50 mb-4">
              {isArabic ? 'روابط سريعة' : 'Quick Links'}
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-secondary-200 hover:text-background-50 transition-colors whitespace-nowrap"
                  >
                    {isArabic ? link.label : link.label_en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h4 className="text-sm font-heading font-bold text-background-50 mb-4">
              {isArabic ? 'ساعات العمل' : 'Working Hours'}
            </h4>
            <ul className="space-y-2.5">
              <li className="text-sm text-secondary-200">
                {isArabic ? 'السبت — الخميس' : 'Sat — Thu'}
                <span className="block text-background-50 font-medium mt-0.5">
                  {isArabic ? '12:00 ظهرًا — 2:00 صباحًا' : '12:00 PM — 2:00 AM'}
                </span>
              </li>
              <li className="text-sm text-secondary-200">
                {isArabic ? 'الجمعة' : 'Friday'}
                <span className="block text-background-50 font-medium mt-0.5">
                  {isArabic ? '2:00 ظهرًا — 2:00 صباحًا' : '2:00 PM — 2:00 AM'}
                </span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-heading font-bold text-background-50 mb-4">
              {isArabic ? 'تواصل معنا' : 'Contact Us'}
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-7 h-7 flex items-center justify-center flex-shrink-0 text-accent-300">
                  <i className="ri-map-pin-line" />
                </span>
                <span className="text-sm text-secondary-200 leading-relaxed">
                  {isArabic
                    ? 'شارع الكورنيش، بجوار مكتبة مصر العامة، قنا'
                    : 'Corniche St., next to Misr Public Library, Qena'}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-7 h-7 flex items-center justify-center flex-shrink-0 text-accent-300">
                  <i className="ri-phone-line" />
                </span>
                <a href="tel:+201234567890" className="text-sm text-secondary-200 hover:text-background-50 transition-colors whitespace-nowrap">
                  0123 456 7890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-7 h-7 flex items-center justify-center flex-shrink-0 text-accent-300">
                  <i className="ri-mail-line" />
                </span>
                <a href="mailto:hello@dagagyounes.com" className="text-sm text-secondary-200 hover:text-background-50 transition-colors whitespace-nowrap">
                  hello@dagagyounes.com
                </a>
              </li>
            </ul>

            {/* Social */}
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-secondary-400 text-background-50 hover:bg-primary-500 transition-colors"
                aria-label="Facebook"
              >
                <i className="ri-facebook-fill text-sm" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-secondary-400 text-background-50 hover:bg-primary-500 transition-colors"
                aria-label="Instagram"
              >
                <i className="ri-instagram-line text-sm" />
              </a>
              <a
                href="https://wa.me/201234567890"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-secondary-400 text-background-50 hover:bg-primary-500 transition-colors"
                aria-label="WhatsApp"
              >
                <i className="ri-whatsapp-line text-sm" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Subscription */}
      <div className="border-t border-secondary-400">
        <div className="max-w-3xl mx-auto px-4 md:px-6 py-10">
          <div className="text-center mb-5">
            <h4 className="text-base font-heading font-bold text-background-50 mb-1">
              {isArabic ? 'اشترك في نشرتنا البريدية' : 'Subscribe to Our Newsletter'}
            </h4>
            <p className="text-xs text-secondary-300">
              {isArabic
                ? 'عروض حصرية، فعاليات جديدة، وأخبار دجاج يونس — أول بأول على إيميلك'
                : 'Exclusive deals, new events, and Dagag Younes news — straight to your inbox'}
            </p>
          </div>
          <form
            action="https://readdy.ai/api/form/d9c25nc8cd94roe67l60"
            method="POST"
            encType="application/x-www-form-urlencoded"
            data-readdy-form=""
            className="flex flex-col sm:flex-row items-center gap-3"
          >
            <div style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }}>
              <input type="text" name="phone_alt" tabIndex={-1} autoComplete="off" aria-hidden="true" readOnly />
            </div>
            <input
              type="email"
              name="email"
              required
              className="flex-1 w-full px-4 py-2.5 bg-secondary-400/50 border border-secondary-300/50 rounded-md text-sm font-body text-background-50 placeholder:text-secondary-200 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-100/30 transition-all"
              placeholder={isArabic ? 'أدخل بريدك الإلكتروني' : 'Enter your email address'}
              dir="ltr"
            />
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-2.5 bg-primary-500 text-background-50 text-sm font-label font-semibold rounded-md hover:bg-primary-600 active:scale-[0.98] transition-all duration-200 whitespace-nowrap cursor-pointer"
            >
              {isArabic ? 'اشترك' : 'Subscribe'}
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-secondary-400">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-secondary-300">
            &copy; {new Date().getFullYear()} {isArabic ? 'دجاج يونس — جميع الحقوق محفوظة' : 'Dagag Younes — All rights reserved.'}
          </p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="text-xs text-secondary-300 hover:text-background-50 transition-colors whitespace-nowrap">
              {isArabic ? 'سياسة الخصوصية' : 'Privacy Policy'}
            </Link>
            <Link to="/terms" className="text-xs text-secondary-300 hover:text-background-50 transition-colors whitespace-nowrap">
              {isArabic ? 'الشروط والأحكام' : 'Terms of Service'}
            </Link>
            <span className="text-xs text-secondary-300">
              {isArabic ? 'صُنع بـ ❤️ في قنا' : 'Made with ❤️ in Qena'}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}