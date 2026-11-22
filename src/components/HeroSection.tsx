import { ArrowLeft, Check, MapPin } from 'lucide-react';
import { MAPS_URL } from '../data/store';

export function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="hero-media" role="img" aria-label="داخل متجر تهاني لمستلزمات الخياطة والتطريز" />
      <div className="hero-shade" />
      <div className="shell hero-content reveal">
        <p className="kicker"><span /> مرحباً بكم في <span /></p>
        <h1>تهاني</h1>
        <p className="hero-subtitle">كل ما تحتاجه <strong>في مكان واحد</strong></p>
        <ul className="hero-points">
          <li><Check size={15} /> منتجات متنوعة وعصرية</li>
          <li><Check size={15} /> جودة عالية وأسعار مناسبة</li>
          <li><Check size={15} /> خدمة مميزة لعملائنا</li>
        </ul>
        <a className="button button-primary" href={MAPS_URL} target="_blank" rel="noreferrer">
          اكتشف موقعنا <MapPin size={18} /> <ArrowLeft size={17} />
        </a>
      </div>
      <div className="hero-ribbon" aria-hidden="true" />
    </section>
  );
}
