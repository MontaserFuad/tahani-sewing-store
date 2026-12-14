export const MAPS_URL = 'https://maps.app.goo.gl/FLPcdkYrzQ8yeg6Y9';
export const WHATSAPP_URL = 'https://wa.me/966599130742';
export const PHONE_DISPLAY = '0578935646';

export type Category = {
  name: string;
  eyebrow: string;
  image: string;
  alt: string;
};

export const categories: Category[] = [
  { name: 'أدوات خياطة وتطريز', eyebrow: 'كل التفاصيل الصغيرة', image: '/assets/sewing-tools.jpg', alt: 'أدوات خياطة وتطريز متنوعة داخل متجر تهاني' },
  { name: 'مكائن خياطة', eyebrow: 'دقة تبدأ من هنا', image: '/assets/sewing-machines.jpg', alt: 'مكائن خياطة معروضة داخل متجر تهاني' },
  { name: 'كلف', eyebrow: 'لمسات تكمّل عملك', image: '/assets/trims.jpg', alt: 'كلف وأشرطة قماشية ملونة للخياطة' },
  { name: 'صوف', eyebrow: 'ألوان تصنع الحكاية', image: '/assets/yarn.jpg', alt: 'كرات صوف ملونة في متجر تهاني' },
  { name: 'خرز', eyebrow: 'تفاصيل تلمع', image: '/assets/beads.jpg', alt: 'خرز ملون مرتب في عبوات داخل متجر تهاني' },
];

export const benefits = [
  { title: 'خدمة عملاء مميزة', body: 'دعم مستمر', icon: 'headphones' },
  { title: 'تسوق بأمان', body: 'موثوق وآمن', icon: 'shield' },
  { title: 'جودة عالية', body: 'في كل المنتجات', icon: 'diamond' },
  { title: 'تنوع كبير', body: 'لكل احتياجاتك', icon: 'bag' },
] as const;
