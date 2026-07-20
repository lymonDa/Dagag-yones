export interface MenuProduct {
  id: string;
  name_ar: string;
  name_en: string;
  description_ar: string;
  description_en: string;
  category: 'main' | 'sandwiches' | 'sides' | 'drinks';
  price: number;
  old_price?: number;
  image: string;
  image_seq: string;
  spice_level: 0 | 1 | 2 | 3;
  prep_time: number;
  badge?: string;
  badge_en?: string;
}

export interface CategoryInfo {
  key: 'main' | 'sandwiches' | 'sides' | 'drinks';
  name_ar: string;
  name_en: string;
  icon: string;
}

export const categories: CategoryInfo[] = [
  { key: 'main', name_ar: 'الوجبات الرئيسية', name_en: 'Main Meals', icon: 'ri-restaurant-line' },
  { key: 'sandwiches', name_ar: 'السندوتشات', name_en: 'Sandwiches', icon: 'ri-bread-line' },
  { key: 'sides', name_ar: 'الإضافات', name_en: 'Sides', icon: 'ri-bowl-line' },
  { key: 'drinks', name_ar: 'المشروبات', name_en: 'Drinks', icon: 'ri-goblet-line' },
];

export const products: MenuProduct[] = [
  {
    id: 'prod-1',
    name_ar: 'وجبة دجاج يونس الخاصة',
    name_en: 'Younes Special Chicken',
    description_ar: 'نصف دجاجة مقرمشة بتتبيلة يونس السرية، تقدم مع أرز بسمتي وبطاطس مقلية وسلطة طحينة',
    description_en: 'Half crispy chicken with Younes secret marinade, served with basmati rice, fries & tahini salad',
    category: 'main',
    price: 185,
    image: 'https://readdy.ai/api/search-image?query=Crispy%20golden%20fried%20half%20chicken%20on%20a%20dark%20charcoal%20plate%2C%20dramatic%20warm%20side%20lighting%2C%20smoke%20wisps%2C%20rustic%20presentation%20with%20fresh%20herbs%2C%20rich%20amber%20and%20golden%20textures%2C%20editorial%20food%20photography%2C%20dark%20moody%20background%2C%20cinematic%20lighting&width=800&height=600&seq=menu-prod-01&orientation=landscape',
    image_seq: 'menu-prod-01',
    spice_level: 1,
    prep_time: 25,
    badge: 'الأكثر مبيعًا',
    badge_en: 'Best Seller',
  },
  {
    id: 'prod-2',
    name_ar: 'وجبة دجاج مقرمش (4 قطع)',
    name_en: 'Crispy Chicken Meal (4pcs)',
    description_ar: '4 قطع دجاج مقرمشة ذهبية مع بطاطس مقلية وخبز طازج وصوص ثوم',
    description_en: '4 pieces of golden crispy chicken with fries, fresh bread & garlic sauce',
    category: 'main',
    price: 145,
    image: 'https://readdy.ai/api/search-image?query=Four%20golden%20crispy%20chicken%20pieces%20on%20dark%20slate%20plate%20with%20golden%20fries%2C%20garlic%20dip%20on%20side%2C%20warm%20amber%20lighting%2C%20smoke%20atmosphere%2C%20rustic%20wood%20table%2C%20editorial%20food%20photography%2C%20rich%20textures%2C%20dark%20moody%20background&width=800&height=600&seq=menu-prod-02&orientation=landscape',
    image_seq: 'menu-prod-02',
    spice_level: 1,
    prep_time: 20,
  },
  {
    id: 'prod-3',
    name_ar: 'وجبة أجنحة حارة',
    name_en: 'Spicy Wings Meal',
    description_ar: '8 قطع أجنحة دجاج حارة بصوص البافلو الخاص، تقدم مع بطاطس ودجز وصوص جبنة',
    description_en: '8 spicy buffalo chicken wings served with potato wedges & cheese dip',
    category: 'main',
    price: 165,
    old_price: 185,
    image: 'https://readdy.ai/api/search-image?query=Spicy%20crispy%20chicken%20wings%20coated%20in%20rich%20red%20buffalo%20sauce%2C%20served%20on%20black%20slate%20plate%2C%20golden%20potato%20wedges%2C%20cheese%20dip%2C%20dramatic%20warm%20lighting%2C%20smoke%20effect%2C%20dark%20background%2C%20editorial%20food%20photography&width=800&height=600&seq=menu-prod-03&orientation=landscape',
    image_seq: 'menu-prod-03',
    spice_level: 3,
    prep_time: 22,
    badge: 'عرض خاص',
    badge_en: 'Special Offer',
  },
  {
    id: 'prod-4',
    name_ar: 'سندوتش دجاج يونس',
    name_en: 'Younes Chicken Sandwich',
    description_ar: 'صدر دجاج مقرمش طري مع خس طازج، طماطم، مخلل وصوص يونس الخاص في خبز بريوش',
    description_en: 'Crispy tender chicken breast with fresh lettuce, tomato, pickles & Younes special sauce in brioche bun',
    category: 'sandwiches',
    price: 75,
    image: 'https://readdy.ai/api/search-image?query=Golden%20crispy%20chicken%20sandwich%20in%20brioche%20bun%20with%20fresh%20lettuce%20and%20tomato%2C%20side%20view%20showing%20layers%2C%20rustic%20wood%20board%2C%20warm%20dramatic%20lighting%2C%20dark%20moody%20background%2C%20editorial%20food%20photography&width=800&height=600&seq=menu-prod-04&orientation=landscape',
    image_seq: 'menu-prod-04',
    spice_level: 1,
    prep_time: 12,
  },
  {
    id: 'prod-5',
    name_ar: 'سندوتش دجاج مشوي',
    name_en: 'Grilled Chicken Sandwich',
    description_ar: 'صدر دجاج مشوي متبل بالأعشاب مع خضار مشكل وصوص زبادي في خبز عربي طازج',
    description_en: 'Herb-marinated grilled chicken breast with mixed veggies & yogurt sauce in fresh Arabic bread',
    category: 'sandwiches',
    price: 80,
    image: 'https://readdy.ai/api/search-image?query=Grilled%20chicken%20breast%20sandwich%20in%20Arabic%20flatbread%20with%20grilled%20vegetables%20and%20herbs%2C%20char%20marks%20on%20chicken%2C%20rustic%20presentation%2C%20warm%20lighting%2C%20dark%20background%2C%20editorial%20food%20photography&width=800&height=600&seq=menu-prod-05&orientation=landscape',
    image_seq: 'menu-prod-05',
    spice_level: 1,
    prep_time: 15,
  },
  {
    id: 'prod-6',
    name_ar: 'سندوتش زنجر حار',
    name_en: 'Spicy Zinger Sandwich',
    description_ar: 'صدر دجاج حار مقرمش مع جبنة شيدر ذايبة، خس آيسبرج وصوص رانش منعش',
    description_en: 'Spicy crispy chicken fillet with melted cheddar, iceberg lettuce & cool ranch sauce',
    category: 'sandwiches',
    price: 82,
    image: 'https://readdy.ai/api/search-image?query=Spicy%20crispy%20chicken%20fillet%20burger%20with%20melted%20cheddar%20cheese%20dripping%2C%20fresh%20lettuce%2C%20sesame%20bun%2C%20rustic%20presentation%2C%20warm%20dramatic%20lighting%2C%20dark%20background%2C%20editorial%20food%20photography&width=800&height=600&seq=menu-prod-06&orientation=landscape',
    image_seq: 'menu-prod-06',
    spice_level: 3,
    prep_time: 12,
  },
  {
    id: 'prod-7',
    name_ar: 'بطاطس مقلية',
    name_en: 'French Fries',
    description_ar: 'بطاطس طازجة مقلية حتى القرمشة الذهبية مع رشة ملح بحري',
    description_en: 'Fresh-cut golden crispy fries with a sprinkle of sea salt',
    category: 'sides',
    price: 25,
    image: 'https://readdy.ai/api/search-image?query=Golden%20crispy%20french%20fries%20in%20metal%20basket%2C%20sea%20salt%20sprinkled%2C%20ketchup%20dip%20on%20side%2C%20dark%20rustic%20table%2C%20warm%20lighting%2C%20editorial%20food%20photography%2C%20dark%20background&width=800&height=600&seq=menu-prod-07&orientation=landscape',
    image_seq: 'menu-prod-07',
    spice_level: 0,
    prep_time: 8,
  },
  {
    id: 'prod-8',
    name_ar: 'سلطة طحينة',
    name_en: 'Tahini Salad',
    description_ar: 'سلطة طحينة كريمية غنية مع خضار طازجة وعصير ليمون',
    description_en: 'Rich creamy tahini salad with fresh vegetables and lemon juice',
    category: 'sides',
    price: 18,
    image: 'https://readdy.ai/api/search-image?query=Traditional%20Arabic%20tahini%20salad%20in%20ceramic%20bowl%2C%20creamy%20texture%20with%20fresh%20parsley%20and%20tomatoes%2C%20olive%20oil%20drizzle%2C%20dark%20rustic%20table%2C%20warm%20lighting%2C%20editorial%20food%20photography%2C%20dark%20background&width=800&height=600&seq=menu-prod-08&orientation=landscape',
    image_seq: 'menu-prod-08',
    spice_level: 0,
    prep_time: 5,
  },
  {
    id: 'prod-9',
    name_ar: 'أرز بسمتي',
    name_en: 'Basmati Rice',
    description_ar: 'أرز بسمتي طويل الحبة مطهو على البخار بنكهة الزعفران والهيل',
    description_en: 'Long-grain basmati rice steamed with saffron and cardamom',
    category: 'sides',
    price: 22,
    image: 'https://readdy.ai/api/search-image?query=Fluffy%20basmati%20rice%20in%20elegant%20bowl%2C%20saffron%20threads%20visible%2C%20steam%20rising%2C%20warm%20amber%20lighting%2C%20dark%20rustic%20table%2C%20editorial%20food%20photography%2C%20dark%20background&width=800&height=600&seq=menu-prod-09&orientation=landscape',
    image_seq: 'menu-prod-09',
    spice_level: 0,
    prep_time: 10,
  },
  {
    id: 'prod-10',
    name_ar: 'بيبسي',
    name_en: 'Pepsi',
    description_ar: 'بيبسي مثلج منعش',
    description_en: 'Ice-cold refreshing Pepsi',
    category: 'drinks',
    price: 15,
    image: 'https://readdy.ai/api/search-image?query=Iced%20cold%20Pepsi%20cola%20in%20glass%20bottle%20with%20condensation%20droplets%2C%20dark%20rustic%20table%2C%20cinematic%20warm%20lighting%2C%20editorial%20beverage%20photography%2C%20dark%20background&width=800&height=600&seq=menu-prod-10&orientation=landscape',
    image_seq: 'menu-prod-10',
    spice_level: 0,
    prep_time: 2,
  },
  {
    id: 'prod-11',
    name_ar: 'عصير ليمون طازج',
    name_en: 'Fresh Lemon Juice',
    description_ar: 'عصير ليمون طبيعي منعش مع نعناع طازج',
    description_en: 'Fresh natural lemon juice with fresh mint',
    category: 'drinks',
    price: 20,
    image: 'https://readdy.ai/api/search-image?query=Fresh%20lemonade%20in%20tall%20glass%20with%20mint%20leaves%20and%20lemon%20slice%2C%20ice%20cubes%2C%20condensation%20on%20glass%2C%20dark%20rustic%20table%2C%20warm%20lighting%2C%20editorial%20beverage%20photography%2C%20dark%20background&width=800&height=600&seq=menu-prod-11&orientation=landscape',
    image_seq: 'menu-prod-11',
    spice_level: 0,
    prep_time: 3,
  },
  {
    id: 'prod-12',
    name_ar: 'مياه معدنية',
    name_en: 'Mineral Water',
    description_ar: 'مياه معدنية طبيعية مثلجة',
    description_en: 'Ice-cold natural mineral water',
    category: 'drinks',
    price: 8,
    image: 'https://readdy.ai/api/search-image?query=Cold%20mineral%20water%20in%20clear%20glass%20bottle%20with%20condensation%2C%20dark%20rustic%20table%2C%20cinematic%20warm%20lighting%2C%20editorial%20beverage%20photography%2C%20dark%20background&width=800&height=600&seq=menu-prod-12&orientation=landscape',
    image_seq: 'menu-prod-12',
    spice_level: 0,
    prep_time: 1,
  },
];