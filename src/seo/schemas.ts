const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://dagagyounes.com';

export interface LocalBusinessSchema {
  '@context': 'https://schema.org';
  '@type': 'Restaurant';
  name: string;
  description: string;
  url: string;
  logo: string;
  image: string;
  telephone: string;
  email: string;
  address: {
    '@type': 'PostalAddress';
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    addressCountry: string;
    postalCode: string;
  };
  geo: {
    '@type': 'GeoCoordinates';
    latitude: string;
    longitude: string;
  };
  openingHoursSpecification: Array<{
    '@type': 'OpeningHoursSpecification';
    dayOfWeek: string[];
    opens: string;
    closes: string;
  }>;
  servesCuisine: string;
  priceRange: string;
  aggregateRating: {
    '@type': 'AggregateRating';
    ratingValue: string;
    reviewCount: string;
    bestRating: string;
  };
  sameAs: string[];
}

export function getLocalBusinessSchema(): LocalBusinessSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: 'دجاج يونس',
    description: 'مطعم دجاج يونس — ألذ دجاج مقرمش في قنا. اطلب أونلاين من منيو دجاج يونس على الكورنيش. توصيل سريع، دفع كاش أو فودافون كاش.',
    url: SITE_URL,
    logo: `${SITE_URL}/vite.svg`,
    image: 'https://readdy.ai/api/search-image?query=Overhead%20flat%20lay%20of%20crispy%20golden%20fried%20chicken%20pieces%20scattered%20on%20dark%20charcoal%20slate%20surface%20with%20fresh%20herbs%20rosemary%20thyme%20scattered%20around%20dramatic%20warm%20lighting%20rich%20amber%20tones%20deep%20shadows%20cinematic%20food%20photography%20rich%20textures%20artistic%20composition&width=1200&height=630&seq=og-home-01&orientation=landscape',
    telephone: '+201234567890',
    email: 'hello@dagagyounes.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'شارع الكورنيش، بجوار مكتبة مصر العامة',
      addressLocality: 'قنا',
      addressRegion: 'محافظة قنا',
      addressCountry: 'EG',
      postalCode: '',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '26.1642',
      longitude: '32.7264',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
        opens: '12:00',
        closes: '02:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Friday'],
        opens: '14:00',
        closes: '02:00',
      },
    ],
    servesCuisine: 'دجاج مقرمش',
    priceRange: 'EGP50-EGP300',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.5',
      reviewCount: '121',
      bestRating: '5',
    },
    sameAs: [
      'https://facebook.com/dagagyounes',
      'https://instagram.com/dagagyounes',
    ],
  };
}

export interface WebPageSchema {
  '@context': 'https://schema.org';
  '@type': 'WebPage';
  name: string;
  description: string;
  url: string;
  inLanguage: string;
}

export function getWebPageSchema(
  pageName: string,
  pageDescription: string,
  pagePath: string,
  language: string = 'ar'
): WebPageSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: pageName,
    description: pageDescription,
    url: `${SITE_URL}${pagePath}`,
    inLanguage: language,
  };
}

export interface MenuItemSchema {
  '@context': 'https://schema.org';
  '@type': 'MenuItem';
  name: string;
  description: string;
  offers: {
    '@type': 'Offer';
    price: string;
    priceCurrency: string;
  };
}

export interface MenuSchema {
  '@context': 'https://schema.org';
  '@type': 'Menu';
  name: string;
  description: string;
  hasMenuSection: Array<{
    '@type': 'MenuSection';
    name: string;
    hasMenuItem: MenuItemSchema[];
  }>;
}

export function getMenuSchema(
  menuItems: Array<{
    id: string;
    name_ar: string;
    name_en: string;
    description_ar: string;
    description_en: string;
    price: number;
    category_ar: string;
    category_en: string;
  }>,
  isArabic: boolean
): MenuSchema {
  const categoryMap = new Map<string, typeof menuItems>();
  menuItems.forEach((item) => {
    const catKey = isArabic ? item.category_ar : item.category_en;
    if (!categoryMap.has(catKey)) categoryMap.set(catKey, []);
    categoryMap.get(catKey)!.push(item);
  });

  const sections = Array.from(categoryMap.entries()).map(([sectionName, items]) => ({
    '@type': 'MenuSection' as const,
    name: sectionName,
    hasMenuItem: items.map((item) => ({
      '@context': 'https://schema.org' as const,
      '@type': 'MenuItem' as const,
      name: isArabic ? item.name_ar : item.name_en,
      description: isArabic ? item.description_ar : item.description_en,
      offers: {
        '@type': 'Offer' as const,
        price: item.price.toString(),
        priceCurrency: 'EGP',
      },
    })),
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: isArabic ? 'منيو دجاج يونس' : 'Dagag Younes Menu',
    description: isArabic
      ? 'قائمة طعام مطعم دجاج يونس — تشكيلة واسعة من الدجاج المقرمش، الوجبات العائلية، السندوتشات، والمقبلات.'
      : 'Dagag Younes full menu — wide selection of crispy chicken, family meals, sandwiches, and appetizers.',
    hasMenuSection: sections,
  };
}

export interface EventSchema {
  '@context': 'https://schema.org';
  '@type': 'Event';
  name: string;
  description: string;
  startDate: string;
  location: {
    '@type': 'Place';
    name: string;
    address: {
      '@type': 'PostalAddress';
      streetAddress: string;
      addressLocality: string;
      addressCountry: string;
    };
  };
  organizer: {
    '@type': 'Organization';
    name: string;
    url: string;
  };
  image: string;
  maximumAttendeeCapacity: number;
  eventStatus: string;
}

export function getEventSchema(event: {
  title_ar: string;
  title_en: string;
  description_ar: string;
  description_en: string;
  image_url: string;
  event_date: string;
  location_ar: string;
  location_en: string;
  max_participants: number;
  is_active: boolean;
}, isArabic: boolean): EventSchema {
  const now = new Date();
  const eventDate = new Date(event.event_date);
  const eventStatus = !event.is_active ? 'https://schema.org/EventCancelled'
    : eventDate < now ? 'https://schema.org/EventScheduled'
    : 'https://schema.org/EventScheduled';

  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: isArabic ? event.title_ar : event.title_en,
    description: isArabic ? event.description_ar : event.description_en,
    startDate: event.event_date,
    location: {
      '@type': 'Place',
      name: isArabic ? event.location_ar : event.location_en,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'شارع الكورنيش',
        addressLocality: 'قنا',
        addressCountry: 'EG',
      },
    },
    organizer: {
      '@type': 'Organization',
      name: 'دجاج يونس',
      url: SITE_URL,
    },
    image: event.image_url,
    maximumAttendeeCapacity: event.max_participants,
    eventStatus,
  };
}

export interface FAQSchema {
  '@context': 'https://schema.org';
  '@type': 'FAQPage';
  mainEntity: Array<{
    '@type': 'Question';
    name: string;
    acceptedAnswer: {
      '@type': 'Answer';
      text: string;
    };
  }>;
}

export function getFAQSchema(faqs: Array<{ question: string; answer: string }>): FAQSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}