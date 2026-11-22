export const MAPS_URL = 'https://maps.app.goo.gl/ApwAiwgVLt1cXYwWA?g_st=awb';
export const WHATSAPP_URL = 'https://wa.me/966578935646';
export const PHONE_DISPLAY = '0578935646';

export type Category = {
  name: string;
  eyebrow: string;
  image: string;
  alt: string;
};

export const categories: Category[] = [
  { name: 'أدوات خياطة وتطريز', eyebrow: 'كل التفاصيل الصغيرة', image: '/manus-storage/async-images/ARXf7jjtmWJG7CR65Jibx2/image-1.webp', alt: 'أدوات خياطة وتطريز متنوعة داخل متجر تهاني' },
  { name: 'مكائن خياطة', eyebrow: 'دقة تبدأ من هنا', image: '/manus-storage/async-images/ARXf7jjtmWJG7CR65Jibx2/image-2.webp', alt: 'مكائن خياطة معروضة داخل متجر تهاني' },
  { name: 'كلف', eyebrow: 'لمسات تكمّل عملك', image: '/manus-storage/async-images/ARXf7jjtmWJG7CR65Jibx2/image-3.webp', alt: 'كلف وأشرطة قماشية ملونة للخياطة' },
  { name: 'صوف', eyebrow: 'ألوان تصنع الحكاية', image: '/manus-storage/async-images/ARXf7jjtmWJG7CR65Jibx2/image-4.webp', alt: 'كرات صوف ملونة في متجر تهاني' },
  { name: 'خرز', eyebrow: 'تفاصيل تلمع', image: '/manus-storage/async-images/ARXf7jjtmWJG7CR65Jibx2/image-5.webp', alt: 'خرز ملون مرتب في عبوات داخل متجر تهاني' },
];

export const benefits = [
  { title: 'خدمة عملاء مميزة', body: 'دعم مستمر', icon: 'headphones' },
  { title: 'تسوق بأمان', body: 'موثوق وآمن', icon: 'shield' },
  { title: 'جودة عالية', body: 'في كل المنتجات', icon: 'diamond' },
  { title: 'تنوع كبير', body: 'لكل احتياجاتك', icon: 'bag' },
] as const;
