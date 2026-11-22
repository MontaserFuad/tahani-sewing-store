import { ArrowLeft } from 'lucide-react';
import { categories } from '../data/store';

export function CategoriesSection() {
  return (
    <section className="section categories-section" id="products">
      <div className="shell">
        <div className="section-heading reveal"><span /><div><p>اختيارات صنعت بعناية</p><h2>أقسام المنتجات</h2></div><span /></div>
        <div className="category-grid">
          {categories.map((category, index) => (
            <a className={`category-card reveal delay-${index + 1}`} href="#contact" key={category.name} aria-label={`التواصل للاستفسار عن ${category.name}`}>
              <img src={category.image} alt={category.alt} loading={index === 0 ? 'eager' : 'lazy'} />
              <div className="category-overlay" />
              <div className="category-copy"><p>{category.eyebrow}</p><h3>{category.name}</h3></div>
              <span className="round-arrow"><ArrowLeft size={17} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
