import { Diamond, Headphones, ShieldCheck, ShoppingBag } from 'lucide-react';
import { benefits } from '../data/store';

const icons = { headphones: Headphones, shield: ShieldCheck, diamond: Diamond, bag: ShoppingBag };

export function BenefitsSection() {
  return (
    <section className="benefits shell reveal" id="about" aria-label="مزايا متجر تهاني">
      {benefits.map((benefit) => {
        const Icon = icons[benefit.icon];
        return (
          <article className="benefit" key={benefit.title}>
            <div className="benefit-icon"><Icon size={25} strokeWidth={2.1} /></div>
            <div><h2>{benefit.title}</h2><p>{benefit.body}</p></div>
          </article>
        );
      })}
    </section>
  );
}
