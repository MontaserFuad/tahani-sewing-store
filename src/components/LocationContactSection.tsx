import { ArrowLeft, MapPin, MessageCircle, Phone } from 'lucide-react';
import { MAPS_URL, PHONE_DISPLAY, WHATSAPP_URL } from '../data/store';

export function LocationContactSection() {
  return (
    <section className="section contact-section" id="contact">
      <div className="shell contact-card reveal">
        <div className="map-preview" aria-label="معاينة موقع متجر تهاني على الخريطة">
          <div className="map-grid" />
          <div className="map-label">تهاني</div>
          <div className="map-pin"><MapPin size={27} fill="currentColor" /></div>
          <span className="map-road road-one" /><span className="map-road road-two" /><span className="map-road road-three" />
          <a className="map-button" href={MAPS_URL} target="_blank" rel="noreferrer">عرض الموقع على خرائط Google <ArrowLeft size={16} /></a>
        </div>
        <div className="contact-details">
          <div className="detail-block"><div className="detail-icon"><MapPin size={22} /></div><div><p className="eyebrow">قريب منك</p><h2>موقعنا</h2><p>تم نقل المحل إلى محل دليله للأقمشة سابقاً<br />سوق القيصرية مقابل بسطات الحريم</p><a className="text-link" href={MAPS_URL} target="_blank" rel="noreferrer">افتح الموقع في خرائط Google <ArrowLeft size={15} /></a></div></div>
          <div className="detail-divider" />
          <div className="detail-block"><div className="detail-icon"><Phone size={22} /></div><div><p className="eyebrow">نسعد بخدمتك</p><h2>تواصل معنا</h2><p>للاستفسار والطلب<br /><a href={`tel:+966578935646`}>{PHONE_DISPLAY}</a></p><a className="whatsapp-cta contact-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noreferrer"><MessageCircle size={19} /> تواصل عبر واتساب</a></div></div>
        </div>
      </div>
    </section>
  );
}
