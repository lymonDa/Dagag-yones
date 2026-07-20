export interface Testimonial {
  id: number;
  name_ar: string;
  name_en: string;
  avatar_url: string;
  rating: number;
  review_ar: string;
  review_en: string;
  date_ar: string;
  date_en: string;
  dish_ar?: string;
  dish_en?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name_ar: 'أحمد سعيد',
    name_en: 'Ahmed Saeed',
    avatar_url: 'https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20Egyptian%20man%20in%20early%2030s%20with%20warm%20genuine%20smile%20clean%20background%20soft%20natural%20lighting%20editorial%20portrait%20photography%20friendly%20approachable%20vibe%20subtle%20warm%20tones&width=160&height=160&seq=avatar-01&orientation=squarish',
    rating: 5,
    review_ar: 'والله العظيم أحلى دجاج في قنا كلها! المقرمش عندهم حكاية — برة مقرمش وجوة طري زي الزبدة. التوصيل سريع والأكل بيوصل سخن. بقالي ٣ سنين باطلب منهم ومفيش مرة خذلوني.',
    review_en: 'Honestly the best chicken in all of Qena! The crispy coating is something else — crunchy outside and butter-soft inside. Delivery is fast and food arrives piping hot. Been ordering for 3 years and they never disappointed me.',
    date_ar: 'منذ أسبوعين',
    date_en: '2 weeks ago',
    dish_ar: 'وجبة الملوك',
    dish_en: 'Royal Meal',
  },
  {
    id: 2,
    name_ar: 'فاطمة علي',
    name_en: 'Fatima Ali',
    avatar_url: 'https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20Egyptian%20woman%20in%20late%2020s%20wearing%20elegant%20hijab%20warm%20genuine%20smile%20soft%20natural%20lighting%20clean%20neutral%20background%20editorial%20portrait%20photography%20friendly%20inviting%20expression&width=160&height=160&seq=avatar-02&orientation=squarish',
    rating: 5,
    review_ar: 'أول ما جربت دجاج يونس قلت لنفسي "أنا فين من زمان؟!" — التتبيلة السرية بتاعتهم روعة، الطعم غني ومختلف عن أي مطعم تاني. أولادي بيحبوه جدًا وبقى الطلب الأسبوعي الثابت بتاعنا. شكرًا يونس!',
    review_en: 'The moment I tried Dagag Younes I thought "Where have I been all this time?!" — their secret marinade is amazing, the flavor is rich and unlike any other restaurant. My kids absolutely love it and it has become our weekly ritual. Thank you Younes!',
    date_ar: 'منذ ٣ أيام',
    date_en: '3 days ago',
    dish_ar: 'أجنحة حارة',
    dish_en: 'Spicy Wings',
  },
  {
    id: 3,
    name_ar: 'محمد الجندي',
    name_en: 'Mohamed El-Gendy',
    avatar_url: 'https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20Egyptian%20man%20in%20mid%2030s%20with%20confident%20friendly%20smile%20casual%20setting%20soft%20natural%20window%20light%20editorial%20portrait%20photography%20relaxed%20approachable%20personality%20warm%20neutral%20tones&width=160&height=160&seq=avatar-03&orientation=squarish',
    rating: 5,
    review_ar: 'جربت كل مطاعم الدجاج في قنا — ودجاج يونس في حتة تانية خالص. الفرق واضح من أول لقمة: الجودة، النضافة، والطعم الملكي بجد. التوصيل محترم جدًا والتعامل راقي. أنصح بيه أي حد عايز ياكل أكل نضيف ولذيذ.',
    review_en: 'I have tried every chicken place in Qena — and Dagag Younes is on a completely different level. The difference is clear from the first bite: quality, cleanliness, and truly royal taste. Delivery is very respectful and service is classy. I recommend it to anyone wanting clean, delicious food.',
    date_ar: 'منذ ٥ أيام',
    date_en: '5 days ago',
    dish_ar: 'دجاج مسحب',
    dish_en: 'Chicken Strips',
  },
  {
    id: 4,
    name_ar: 'سارة حسين',
    name_en: 'Sara Hussein',
    avatar_url: 'https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20Egyptian%20woman%20in%20early%2030s%20with%20beautiful%20warm%20smile%20elegant%20hijab%20soft%20studio%20lighting%20clean%20bright%20background%20editorial%20portrait%20photography%20cheerful%20authentic%20expression%20gentle%20tones&width=160&height=160&seq=avatar-04&orientation=squarish',
    rating: 5,
    review_ar: 'من ساعة ما فتحوا وأنا زبونة وفية! أحسن حاجة فيهم إن الجودة ثابتة — مفيش يوم الدجاج بيختلف عن التاني. الموظفين ودودين جدًا والتوصيل دايمًا في الميعاد. المطعم الوحيد اللي باثق فيه ١٠٠٪.',
    review_en: 'I have been a loyal customer since they opened! The best thing about them is the consistency — the chicken never varies from day to day. Staff is super friendly and delivery is always on time. The only restaurant I trust 100%.',
    date_ar: 'منذ أسبوع',
    date_en: '1 week ago',
    dish_ar: 'طبق عائلي',
    dish_en: 'Family Platter',
  },
  {
    id: 5,
    name_ar: 'كريم عبدالله',
    name_en: 'Karim Abdullah',
    avatar_url: 'https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20Egyptian%20man%20in%20late%2020s%20with%20relaxed%20genuine%20smile%20outdoor%20cafe%20setting%20soft%20golden%20hour%20light%20editorial%20portrait%20photography%20easygoing%20friendly%20personality%20warm%20ambient%20tones&width=160&height=160&seq=avatar-05&orientation=squarish',
    rating: 4,
    review_ar: 'الدجاج عندهم تحفة — مقرمش ومتبل تمام. بس ياريت يزودوا مندوبين توصيل في أوقات الذروة عشان الطلبات بتتأخر شوية. غير كده الأكل ممتاز والطعم يستاهل الانتظار. برشح وجبة الملوك لأي حد جديد.',
    review_en: 'Their chicken is a masterpiece — crispy and perfectly seasoned. Just wish they would add more delivery drivers during peak hours as orders get slightly delayed. Other than that the food is excellent and the taste is worth the wait. I recommend the Royal Meal to any newcomer.',
    date_ar: 'منذ ٣ أسابيع',
    date_en: '3 weeks ago',
    dish_ar: 'وجبة الملوك',
    dish_en: 'Royal Meal',
  },
  {
    id: 6,
    name_ar: 'نورا مصطفى',
    name_en: 'Nora Moustafa',
    avatar_url: 'https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20Egyptian%20woman%20in%20mid%2020s%20bright%20genuine%20smile%20stylish%20hijab%20warm%20studio%20lighting%20clean%20pastel%20background%20editorial%20portrait%20photography%20happy%20authentic%20expression%20soft%20feminine%20tones&width=160&height=160&seq=avatar-06&orientation=squarish',
    rating: 5,
    review_ar: 'عشقي لدجاج يونس مش طبيعي! كل ما أجيب حد يزورني من برة قنا أول حاجة باطلبها — دجاج يونس. الكل بيشهد إنه أحلى دجاج داقوه في حياتهم. التغليف شيك والأكل بيكون لسه سخن. باختصار: الأسطورة مستمرة!',
    review_en: 'My love for Dagag Younes is unreal! Every time I have visitors from outside Qena, the first thing I order is Dagag Younes. Everyone testifies it is the best chicken they ever tasted. Packaging is chic and food is still hot. In short: the legend continues!',
    date_ar: 'منذ يومين',
    date_en: '2 days ago',
    dish_ar: 'وجبة أطفال',
    dish_en: 'Kids Meal',
  },
];