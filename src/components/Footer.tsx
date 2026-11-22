import { Camera, MapPin, MessageCircle, ShoppingBag } from 'lucide-react';
import { MAPS_URL, PHONE_DISPLAY, WHATSAPP_URL } from '../data/store';

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <div className="footer-brand"><div className="footer-logo"><span className="brand-mark"><ShoppingBag size={19} /></span><strong>تهاني</strong></div><p>اختيارك الأفضل دائماً..</p></div>
        <div className="footer-center"><p>© 2026 تهاني — جميع الحقوق محفوظة</p><strong>{PHONE_DISPLAY}</strong><small className="developer-credit">طوّرناه بحب <span aria-hidden="true">❤</span> م/ منتصر آل زياد للتواصل 057893564</small></div>
        <div className="socials" aria-label="روابط التواصل"><a href={MAPS_URL} target="_blank" rel="noreferrer" aria-label="الموقع"><MapPin size={19} /></a><a href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="واتساب"><MessageCircle size={19} /></a><a href="#contact" aria-label="التواصل البصري"><Camera size={19} /></a></div>
      </div>
    </footer>
  );
}
