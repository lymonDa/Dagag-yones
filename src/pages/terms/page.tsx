import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { getWebPageSchema } from '@/seo/schemas';

export default function TermsPage() {
  const { i18n } = useTranslation();
  const isArabic = i18n.language === 'ar';

  const webPageLD = JSON.stringify(
    getWebPageSchema(
      isArabic ? 'الشروط والأحكام — دجاج يونس' : 'Terms of Service — Dagag Younes',
      isArabic
        ? 'شروط وأحكام استخدام موقع دجاج يونس — الطلبات، الدفع، التوصيل، الإلغاء، والملكية الفكرية. يرجى قراءتها بعناية.'
        : 'Dagag Younes Terms of Service — orders, payment, delivery, cancellation, and intellectual property. Please read carefully.',
      '/terms',
    ),
  );

  const sections = [
    {
      title: isArabic ? '1. قبول الشروط' : '1. Acceptance of Terms',
      content: isArabic
        ? 'باستخدامك لموقع دجاج يونس (dagagyounes.com)، أنت بتوافق على الالتزام بشروط الاستخدام دي. لو مش موافق على أي بند، يرجى عدم استخدام الموقع.'
        : 'By using the Dagag Younes website (dagagyounes.com), you agree to be bound by these Terms of Use. If you do not agree with any part, please do not use the website.',
    },
    {
      title: isArabic ? '2. الخدمات المقدمة' : '2. Services Provided',
      content: isArabic
        ? 'دجاج يونس بيقدم خدمات طلب الطعام أونلاين، توصيل للمنازل، تسجيل في الفعاليات، وعروض ترويجية. كل الخدمات دي متاحة حسب التوفر الجغرافي في منطقة قنا.'
        : 'Dagag Younes provides online food ordering, home delivery, event registration, and promotional offers. All services are subject to geographic availability in the Qena area.',
    },
    {
      title: isArabic ? '3. الطلبات والدفع' : '3. Orders & Payment',
      items: [
        isArabic
          ? 'كل الأسعار المعروضة بالجنيه المصري وتشمل ضريبة القيمة المضافة.'
          : 'All prices are displayed in Egyptian Pounds and include VAT.',
        isArabic
          ? 'الأسعار قابلة للتغيير بدون إشعار مسبق.'
          : 'Prices are subject to change without prior notice.',
        isArabic
          ? 'طرق الدفع المتاحة: كاش عند الاستلام، أو تحويل فودافون كاش.'
          : 'Available payment methods: Cash on Delivery, or Vodafone Cash transfer.',
        isArabic
          ? 'لما بتدفع بفودافون كاش، الطلب مش بيتأكد غير لما نوصل إشعار تأكيد من الإدارة.'
          : 'When paying via Vodafone Cash, the order is not confirmed until you receive a confirmation notification from management.',
        isArabic
          ? 'بنحتفظ بحق رفض أو إلغاء أي طلب لأي سبب.'
          : 'We reserve the right to refuse or cancel any order at any time.',
      ],
    },
    {
      title: isArabic ? '4. التوصيل' : '4. Delivery',
      items: [
        isArabic
          ? 'التوصيل متاح داخل نطاق مدينة قنا والمناطق المحيطة.'
          : 'Delivery is available within Qena city and surrounding areas.',
        isArabic
          ? 'رسوم التوصيل 20 جنيه مصري على كل طلب.'
          : 'Delivery fee is 20 EGP per order.',
        isArabic
          ? 'وقت التوصيل التقديري 30-45 دقيقة حسب المسافة وحالة الزحمة.'
          : 'Estimated delivery time is 30-45 minutes depending on distance and traffic conditions.',
        isArabic
          ? 'العميل مسؤول عن إدخال عنوان توصيل صحيح. أي خطأ في العنوان واللي يترتب عليه تأخير أو فشل في التوصيل مش مسؤوليتنا.'
          : 'The customer is responsible for providing a correct delivery address. Any errors in the address resulting in delays or failed delivery are not our responsibility.',
      ],
    },
    {
      title: isArabic ? '5. الإلغاء والإرجاع' : '5. Cancellation & Returns',
      items: [
        isArabic
          ? 'تقدر تلغي الطلب قبل ما يتم تأكيده — عن طريق التواصل معانا مباشرة.'
          : 'You can cancel your order before it is confirmed — by contacting us directly.',
        isArabic
          ? 'بعد التأكيد، الطلب ممكن يتلغى بس قبل ما يبدأ التحضير.'
          : 'After confirmation, the order can only be cancelled before preparation begins.',
        isArabic
          ? 'لو استلمت طلب فيه مشكلة (منتج ناقص أو خطأ)، تواصل معانا في خلال 30 دقيقة من الاستلام وهيتم تعويضك.'
          : 'If you receive an order with an issue (missing item or error), contact us within 30 minutes of receiving it and you will be compensated.',
        isArabic
          ? 'مش بنقبل إرجاع منتجات غذائية بعد فتحها لأسباب تتعلق بسلامة الغذاء.'
          : 'We do not accept returns of opened food products due to food safety concerns.',
      ],
    },
    {
      title: isArabic ? '6. الملكية الفكرية' : '6. Intellectual Property',
      content: isArabic
        ? 'كل المحتوى الموجود على الموقع — بما فيه النصوص، الصور، الشعارات، والعلامات التجارية — هو ملكية حصرية لـ "دجاج يونس". ممنوع نسخ أو إعادة استخدام أي محتوى بدون إذن كتابي.'
        : 'All content on the website — including text, images, logos, and trademarks — is the exclusive property of Dagag Younes. Copying or reusing any content without written permission is prohibited.',
    },
    {
      title: isArabic ? '7. تحديد المسؤولية' : '7. Limitation of Liability',
      content: isArabic
        ? 'دجاج يونس مش مسؤول عن أي أضرار غير مباشرة أو عرضية أو تبعية ناتجة عن استخدام الموقع أو الاعتماد على أي محتوى. الخدمات مقدمة "كما هي" بدون أي ضمانات صريحة أو ضمنية.'
        : 'Dagag Younes is not liable for any indirect, incidental, or consequential damages arising from the use of the website or reliance on any content. Services are provided "as is" without any express or implied warranties.',
    },
    {
      title: isArabic ? '8. تعديل الشروط' : '8. Changes to Terms',
      content: isArabic
        ? 'بنحتفظ بحق تعديل شروط الاستخدام في أي وقت. التعديلات بتسري فور نشرها على الموقع. استخدامك المستمر للموقع بعد التعديل بيعتبر موافقة منك على الشروط الجديدة.'
        : 'We reserve the right to modify these Terms of Use at any time. Changes take effect immediately upon posting on the website. Your continued use of the website after changes constitutes acceptance of the new terms.',
    },
    {
      title: isArabic ? '9. القانون الحاكم' : '9. Governing Law',
      content: isArabic
        ? 'الشروط دي خاضعة لقوانين جمهورية مصر العربية. أي نزاع بينك وبين دجاج يونس هيكون خاضع للاختصاص القضائي لمحاكم قنا.'
        : 'These terms are governed by the laws of the Arab Republic of Egypt. Any dispute between you and Dagag Younes shall be subject to the jurisdiction of Qena courts.',
    },
    {
      title: isArabic ? '10. التواصل' : '10. Contact',
      content: isArabic
        ? 'عندك أسئلة عن الشروط والأحكام؟ تواصل معانا على:'
        : 'Have questions about the Terms of Service? Contact us at:',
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
            {isArabic ? 'الشروط والأحكام' : 'Terms of Service'}
          </h1>
          <p className="text-sm text-foreground-500 font-body">
            {isArabic
              ? 'آخر تحديث: 16 يوليو 2026 — من فضلك اقرأ الشروط دي بعناية قبل استخدام الموقع.'
              : 'Last updated: July 16, 2026 — Please read these terms carefully before using the website.'}
          </p>
        </div>

        <div className="bg-background-50 rounded-lg border border-background-200/70 p-6 md:p-8 space-y-8">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-lg font-heading font-bold text-foreground-950 mb-3">{section.title}</h2>
              {section.items ? (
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
              ) : (
                <p className="text-sm text-foreground-600 font-body leading-relaxed">{section.content}</p>
              )}
            </div>
          ))}

          {/* Contact info for last section */}
          <div className="pt-2 space-y-2">
            <div className="flex items-center gap-3 text-sm text-foreground-600 font-body">
              <span className="w-7 h-7 flex items-center justify-center flex-shrink-0 text-primary-500">
                <i className="ri-mail-line" />
              </span>
              <a href="mailto:hello@dagagyounes.com" className="hover:text-primary-600 transition-colors">
                hello@dagagyounes.com
              </a>
            </div>
            <div className="flex items-center gap-3 text-sm text-foreground-600 font-body">
              <span className="w-7 h-7 flex items-center justify-center flex-shrink-0 text-primary-500">
                <i className="ri-phone-line" />
              </span>
              <a href="tel:+201234567890" className="hover:text-primary-600 transition-colors" dir="ltr">
                0123 456 7890
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}