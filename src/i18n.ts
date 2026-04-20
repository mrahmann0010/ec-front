import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: {
        shop: 'Shop',
        categories: 'Categories',
        ourFarms: 'Our Farms',
        about: 'About',
        contact: 'Contact',
        login: 'Login',
        english: 'English',
        bengali: 'বাংলা',
      },
      hero: {
        title1: 'Pure Organic,',
        title2: 'Naturally.',
        description:
          'Farm-to-table products from generations of care. Cold-pressed oils, raw honey, heritage spices—crafted without compromise.',
        shopProducts: 'Shop Products',
        learnMore: 'Learn More',
      },
      featured: {
        label: 'FEATURED PRODUCT',
        title: 'Heritage Wildflower Honey',
        description:
          'Harvested by hand from remote Himalayan meadows. Raw, unfiltered, and unheated—preserving every enzyme and nutrient. Each jar contains the nectar of over 2 million wildflowers.',
        bullet1: 'Raw and unprocessed',
        bullet2: 'Rich in enzymes and natural probiotics',
        bullet3: 'Lab tested for purity',
        productInfo: '500ml Pure Honey',
        addToCart: 'Add to Cart',
      },
      collection: {
        label: 'OUR COLLECTION',
        title: 'Trusted by Thousands',
      },
      products: {
        mustard: {
          name: 'Cold-Pressed Mustard Oil',
          desc: 'Traditional extraction method',
          price: '₹599',
        },
        honey: {
          name: 'Wildflower Honey',
          desc: 'Raw, unfiltered, pure',
          price: '₹899',
        },
        spice: {
          name: 'Heritage Spice Blend',
          desc: 'Ancient recipe, modern care',
          price: '₹449',
        },
      },
      trust: {
        label: 'WHY TRUST US',
        title: 'Quality You Can Count On',
        pillar1: {
          title: '100% Certified Organic',
          desc: 'Independently verified standards',
        },
        pillar2: {
          title: 'Farm to Table',
          desc: 'Direct relationships with farmers',
        },
        pillar3: {
          title: 'Cold Pressed',
          desc: 'Ancient techniques, no heat',
        },
        pillar4: {
          title: 'Lab Tested',
          desc: 'Third-party verified purity',
        },
      },
      roots: {
        label: 'OUR ROOTS',
        title1: 'Grown with',
        title2: 'Care & Commitment',
        description:
          'For over 40 years, our farming partners have tended the same soil, practicing regenerative agriculture and honoring the land. Every product is a result of patience, knowledge passed through generations, and an unwavering commitment to quality.',
        quote:
          '"We don\'t compromise on shortcuts. Quality comes from respect for the earth and the families who will nourish themselves with what we grow."',
        storyButton: 'Our Story',
      },
      newsletter: {
        label: 'STAY CONNECTED',
        title: 'Farm Stories & Recipes',
        description:
          'Discover wellness tips, exclusive recipes, and stories from our farms. Plus, 10% off your first order.',
        placeholder: 'your@email.com',
        subscribe: 'Subscribe',
      },
      footer: {
        brandDescription: 'Pure organic products, from heritage farms to your table.',
        shopHeadline: 'Shop',
        companyHeadline: 'Company',
        supportHeadline: 'Support',
        allProducts: 'All Products',
        oils: 'Oils & Extracts',
        honey: 'Honey & Syrups',
        spices: 'Spices',
        about: 'About',
        ourFarms: 'Our Farms',
        sustainability: 'Sustainability',
        contact: 'Contact',
        faq: 'FAQ',
        shipping: 'Shipping',
        returns: 'Returns',
        privacy: 'Privacy',
        copyright: '© 2024 Harvest Organic. All rights reserved.',
        certified: 'Certified Organic • Sustainably Sourced • Lab Tested',
      },
    },
  },
  bn: {
    translation: {
      nav: {
        shop: 'দোকান',
        categories: 'ক্যাটেগরি',
        ourFarms: 'আমাদের খামার',
        about: 'আমাদের সম্পর্কে',
        contact: 'যোগাযোগ',
        login: 'লগইন',
        english: 'English',
        bengali: 'বাংলা',
      },
      hero: {
        title1: 'পরিপূর্ণ জৈব,',
        title2: 'প্রাকৃতিকভাবেই।',
        description:
          'দীর্ঘ প্রজন্মের যত্নে খামার থেকে আপনার টেবিলে পণ্য। ঠাণ্ডা চাপা তেল, কাঁচা মধু, ঐতিহ্যবাহী মসলা—কোনও আপোষ ছাড়াই তৈরি।',
        shopProducts: 'পণ্য কিনুন',
        learnMore: 'আরো জানুন',
      },
      featured: {
        label: 'বৈশিষ্ট্যযুক্ত পণ্য',
        title: 'হেরিটেজ ওয়াইল্ডফ্লাওয়ার হানি',
        description:
          'দূর হিমালয়ের মরুভূমি থেকে হাতে সংগ্রহ করা। কাঁচা, ছাঁকাই করা নয়, এবং উত্তপ্ত নয়—প্রতি এনজাইম এবং পুষ্টি অক্ষুন্ন রেখে। প্রতিটি জার ২ মিলিয়নেরও বেশি ফুলের অরুচি ধারণ করে।',
        bullet1: 'কাঁচা ও অপরিবর্তিত',
        bullet2: 'এনজাইম এবং প্রাকৃতিক প্রোবায়োটিকসমৃদ্ধ',
        bullet3: 'শুদ্ধতার জন্য পরীক্ষা করা',
        productInfo: '৫০০মিলি খাঁটি মধু',
        addToCart: 'টুকে রাখুন',
      },
      collection: {
        label: 'আমাদের সংগ্রহ',
        title: 'হাজারদের বিশ্বাস',
      },
      products: {
        mustard: {
          name: 'ঠাণ্ডা চাপা সরিষার তেল',
          desc: 'ঐতিহ্যবাহী প্রক্রিয়াকরণ পদ্ধতি',
          price: '₹৫৯৯',
        },
        honey: {
          name: 'বন্য ফুলের মধু',
          desc: 'কাঁচা, ছাঁকা নয়, বিশুদ্ধ',
          price: '₹৮৯৯',
        },
        spice: {
          name: 'হেরিটেজ মসলার মিশ্রণ',
          desc: 'প্রাচীন রেসিপি, আধুনিক যত্ন',
          price: '₹৪৪৯',
        },
      },
      trust: {
        label: 'কেন আমাদের বিশ্বাস করবেন',
        title: 'যে মানে আপনি নির্ভর করতে পারেন',
        pillar1: {
          title: '১০০% সার্টিফাইড অর্গানিক',
          desc: 'স্বয়ংক্রিয়ভাবে যাচাই করা মান',
        },
        pillar2: {
          title: 'খামার থেকে টেবিল',
          desc: 'কৃষকদের সাথে সরাসরি সম্পর্ক',
        },
        pillar3: {
          title: 'ঠাণ্ডা চাপা',
          desc: 'উত্তাপে নয়, প্রাচীন কৌশল',
        },
        pillar4: {
          title: 'ল্যাব পরীক্ষিত',
          desc: 'তৃতীয় পক্ষের শুদ্ধতা যাচাইকরণ',
        },
      },
      roots: {
        label: 'আমাদের শেকড়',
        title1: 'যত্ন ও',
        title2: 'প্রতিশ্রুতি সহ বড়',
        description:
          '৪০ বছরেরও বেশি সময় ধরে, আমাদের কৃষি অংশীদাররা একই মাটি রক্ষা করেছেন, পুনরুজ্জীবনকারী কৃষি অনুশীলন করে এবং জমিকে সম্মান করেছেন। প্রতিটি পণ্য ধৈর্য, প্রজন্মের জ্ঞান এবং মানের প্রতি অনমনীয় অঙ্গীকারের ফল।',
        quote:
          '"আমরা শর্টকাটে আপোষ করি না। মান আসে পৃথিবীর প্রতি সম্মান এবং সেই পরিবারদের জন্য যারা আমাদের ফলনকে পুষ্ট করবে।"',
        storyButton: 'আমাদের গল্প',
      },
      newsletter: {
        label: 'সংযুক্ত থাকুন',
        title: 'খামারের গল্প ও রেসিপি',
        description:
          'স্বাস্থ্যবান সংক্রান্ত টিপস, এক্সক্লুসিভ রেসিপি, এবং আমাদের খামার থেকে গল্প আবিষ্কার করুন। প্রথম অর্ডারে ১০% ছাড়।',
        placeholder: 'আপনার@email.com',
        subscribe: 'সাবস্ক্রাইব',
      },
      footer: {
        brandDescription: 'ঐতিহ্যবাহী খামার থেকে আপনার টেবিল পর্যন্ত খাঁটি জৈব পণ্য।',
        shopHeadline: 'দোকান',
        companyHeadline: 'কোম্পানি',
        supportHeadline: 'সহায়তা',
        allProducts: 'সমস্ত পণ্য',
        oils: 'তেল ও নির্যাস',
        honey: 'মধু ও সিরাপ',
        spices: 'মসলাসমূহ',
        about: 'আমাদের সম্পর্কে',
        ourFarms: 'আমাদের খামার',
        sustainability: 'টেকসইতা',
        contact: 'যোগাযোগ',
        faq: 'প্রশ্নোত্তর',
        shipping: 'শিপিং',
        returns: 'রিটার্নস',
        privacy: 'গোপনীয়তা',
        copyright: '© ২০২৪ হার্ভেস্ট অর্গানিক। সর্বস্বত্ব সংরক্ষিত।',
        certified: 'সার্টিফাইড অর্গানিক • টেকসইভাবে সংগ্রহীত • ল্যাব পরীক্ষিত',
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
