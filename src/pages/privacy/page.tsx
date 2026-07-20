import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { getWebPageSchema } from '@/seo/schemas';

export default function PrivacyPage() {
  const { i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';

  const webPageLD = JSON.stringify(
    getWebPageSchema(
      isArabic ? 'سياسة الخصوصية — دجاج يونس' : 'Privacy Policy — Dagag Younes',
      isArabic
        ? 'سياسة خصوصية مطعم دجاج يونس — كيف نجمع ونستخدم ونحمي بياناتك الشخصية. نلتزم بأعلى معايير الأمان والشفافية.'
        : 'Dagag Younes Privacy Policy — How we collect, use, and protect your personal data. Committed to the highest standards of security and transparency.',
      '/privacy',
    ),
  );

  const sections = [
    {
      title: isArabic ? '1. المعلومات اللي بنجمعها' : '1. Information We Collect',
      items: [
        isArabic
          ? 'المعلومات الشخصية: الاسم، رقم الهاتف، البريد الإلكتروني، وعنوان التوصيل — ودي بناخدها لما بتعمل طلب أو بتسجل في الفعاليات.'
          : 'Personal Information: Name, phone number, email address, and delivery address — collected when you place an order or register for events.',
        isArabic
          ? 'معلومات الطلب: المنتجات اللي طلبتها، المبلغ الإجمالي، وطريقة الدفع المفضلة.'
          : 'Order Information: Products ordered, total amount, and preferred payment method.',
        isArabic
          ? 'معلومات تقنية: زي نوع المتصفح، نظام التشغيل، وعنوان IP — ودي بنستخدمها لتحسين تجربتك على الموقع.'
          : 'Technical Information: Such as browser type, operating system, and IP address — used to improve your website experience.',
      ],
    },
    {
      title: isArabic ? '2. إزاي بنستخدم المعلومات دي؟' : '2. How We Use Your Information',
      items: [
        isArabic
          ? 'عشان نأكد طلبك ونتواصل معاك بخصوص حالة التوصيل.'
          : 'To confirm your order and communicate with you about delivery status.',
        isArabic
          ? 'عشان نبعتلك إيميلات تأكيد الطلب وتحديثات الحالة.'
          : 'To send you order confirmation emails and status updates.',
        isArabic
          ? 'عشان نحسن خدماتنا ونعرف إيه اللي عملاؤنا بيحبوه.'
          : 'To improve our services and understand what our customers love.',
        isArabic
          ? 'عشان نرسل عروض حصرية لو وافقت تستلم نشرتنا البريدية.'
          : 'To send exclusive offers if you consented to receive our newsletter.',
        isArabic
          ? 'مش هنبيع معلوماتك لأي طرف تالت — أبدًا.'
          : 'We will never sell your information to any third party — ever.',
      ],
    },
    {
      title: isArabic ? '3. الدفع والأمان' : '3. Payment & Security',
      items: [
        isArabic
          ? 'كل بيانات الدفع بتتم بشكل آمن. لما بتدفع كاش عند الاستلام، مفيش بيانات مالية بتتخزن عندنا.'
          : 'All payment data is handled securely. When paying cash on delivery, no financial data is stored.',
        isArabic
          ? 'لما بتدفع بفودافون كاش، صورة إثبات التحويل بتتخزن بشكل آمن على سيرفرات مشفرة وبتتمسح بعد تأكيد الطلب.'
          : 'When paying via Vodafone Cash, your payment proof image is securely stored on encrypted servers and deleted after order confirmation.',
        isArabic
          ? 'بنستخدم بروتوكول HTTPS لتشفير كل الاتصالات بين متصفحك وسيرفراتنا.'
          : 'We use HTTPS protocol to encrypt all communication between your browser and our servers.',
      ],
    },
    {
      title: isArabic ? '4. الاحتفاظ بالبيانات' : '4. Data Retention',
      items: [
        isArabic
          ? 'بنحتفظ ببيانات طلبك لمدة سنة من تاريخ الطلب لأغراض محاسبية وقانونية.'
          : 'We retain your order data for one year from the order date for accounting and legal purposes.',
        isArabic
          ? 'تقدر تطلب مسح بياناتك الشخصية في أي وقت عن طريق التواصل معانا.'
          : 'You can request deletion of your personal data at any time by contacting us.',
        isArabic
          ? 'لو مش عايز تستلم نشرتنا البريدية، تقدر تلغي اشتراكك في أي وقت من خلال لينك إلغاء الاشتراك في الإيميل.'
          : 'If you no longer want our newsletter, you can unsubscribe anytime via the unsubscribe link in the email.',
      ],
    },
    {
      title: isArabic ? '5. الكوكيز (ملفات تعريف الارتباط)' : '5. Cookies',
      items: [
        isArabic
          ? 'بنستخدم الكوكيز عشان نحسن تجربتك — زي حفظ محتويات السلة وتفضيلات اللغة.'
          : 'We use cookies to improve your experience — such as saving cart contents and language preferences.',
        isArabic
          ? 'تقدر تعطل الكوكيز من إعدادات المتصفح، بس ده ممكن يأثر على تجربة التسوق.'
          : 'You can disable cookies in your browser settings, but this may affect your shopping experience.',
        isArabic
          ? 'مفيش أي طرف تالت بيستخدم الكوكيز على موقعنا.'
          : 'No third parties use cookies on our website.',
      ],
    },
    {
      title: isArabic ? '6. حقوقك' : '6. Your Rights',
      items: [
        isArabic
          ? 'حق الوصول: تقدر تطلب نسخة من بياناتك الشخصية اللي عندنا.'
          : 'Right of Access: You can request a copy of your personal data we hold.',
        isArabic
          ? 'حق التصحيح: تقدر تصحح أي بيانات غير دقيقة.'
          : 'Right to Rectification: You can correct any inaccurate data.',
        isArabic
          ? 'حق المسح: تقدر تطلب مسح بياناتك.'
          : 'Right to Erasure: You can request deletion of your data.',
        isArabic
          ? 'للتواصل بخصوص أي طلب متعلق بالخصوصية: hello@dagagyounes.com'
          : 'To contact us about any privacy-related request: hello@dagagyounes.com',
      ],
    },
    {
      title: isArabic ? '7. تحديثات سياسة الخصوصية' : '7. Privacy Policy Updates',
      items: [
        isArabic
          ? 'لما نعدل سياسة الخصوصية، هنحدث التاريخ تحت وهنبلغ المستخدمين المسجلين.'
          : 'When we update the privacy policy, we will update the date below and notify registered users.',
        isArabic
          ? 'آخر تحديث: 16 يوليو 2026'
          : 'Last updated: July 16, 2026',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: webPageLD }} />
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 md:px-6 py-10 md:py-16">
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-foreground-500 hover:text-foreground-700 font-body transition-colors mb-4"
          >
            <i className="ri-arrow-right-line" />
            {isArabic ? 'العودة للرئيسية' : 'Back to Home'}
          </Link>
          <h1 className="text-2xl md:text-4xl font-heading font-bold text-foreground-950 mb-2">
            {isArabic ? 'سياسة الخصوصية' : 'Privacy Policy'}
          </h1>
          <p className="text-sm text-foreground-500 font-body">
            {isArabic
              ? 'آخر تحديث: 16 يوليو 2026 — خصوصيتك مهمة عندنا، وبنحترمها جدًا.'
              : 'Last updated: July 16, 2026 — Your privacy matters to us, and we take it seriously.'}
          </p>
        </div>

        <div className="bg-background-50 rounded-lg border border-background-200/70 p-6 md:p-8 space-y-8">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-lg font-heading font-bold text-foreground-950 mb-3">{section.title}</h2>
              <ul className="space-y-2.5" dir={isArabic ? 'rtl' : 'ltr'}>
                {section.items.map((item, idx) => (
                  <li key={idx} className="flex gap-3 text-sm text-foreground-600 font-body leading-relaxed">
                    <span className="text-primary-500 mt-1 flex-shrink-0">
                      <i className="ri-checkbox-circle-line text-sm" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-foreground-400 font-body">
            {isArabic
              ? 'عندك أسئلة عن الخصوصية؟ '
              : 'Have questions about privacy? '}
            <Link to="/about" className="text-primary-500 hover:text-primary-600 underline cursor-pointer">
              {isArabic ? 'اتواصل معانا' : 'Contact us'}
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}