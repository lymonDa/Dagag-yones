import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import Hero from '@/pages/home/components/Hero';
import Stats from '@/pages/home/components/Stats';
import UpcomingEvents from '@/pages/home/components/UpcomingEvents';
import MenuSection from '@/pages/home/components/MenuSection';
import Testimonials from '@/pages/home/components/Testimonials';
import { getLocalBusinessSchema, getWebPageSchema, getFAQSchema } from '@/seo/schemas';

const localBusinessLD = JSON.stringify(getLocalBusinessSchema());

const homePageLD = JSON.stringify(
  getWebPageSchema(
    'دجاج يونس — طعم الملوك | مطعم دجاج يونس الكورنيش قنا',
    'مطعم دجاج يونس — ألذ دجاج مقرمش في قنا. اطلب أونلاين من منيو دجاج يونس على الكورنيش. توصيل سريع، دفع كاش أو فودافون كاش. تقييم 4.5 نجوم.',
    '/',
  ),
);

const homeFAQLD = JSON.stringify(
  getFAQSchema([
    {
      question: 'ما هي طرق الدفع المتاحة في دجاج يونس؟',
      answer: 'نقبل الدفع كاش عند الاستلام أو تحويل فودافون كاش. اختر الطريقة اللي تناسبك عند إتمام الطلب.',
    },
    {
      question: 'كم يستغرق وقت التوصيل؟',
      answer: 'وقت التوصيل التقديري 30-45 دقيقة حسب المسافة وحالة الزحمة في مدينة قنا.',
    },
    {
      question: 'هل يوجد توصيل لكل مناطق قنا؟',
      answer: 'التوصيل متاح داخل نطاق مدينة قنا والمناطق المحيطة. رسوم التوصيل 20 جنيه فقط.',
    },
    {
      question: 'كيف يمكنني تتبع طلبي؟',
      answer: 'يمكنك تتبع طلبك من خلال صفحة تتبع الطلب باستخدام رقم هاتفك أو رقم الطلب، أو من خلال الرابط اللي بيوصلك بعد تأكيد الطلب.',
    },
  ]),
);

export default function Home() {
  return (
    <div className="min-h-screen bg-background-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: localBusinessLD }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: homePageLD }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: homeFAQLD }} />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <UpcomingEvents />
        <MenuSection />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}