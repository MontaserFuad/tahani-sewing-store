import { Menu, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { WHATSAPP_URL } from '../data/store';

const links = [
  ['الرئيسية', '#home'],
  ['من نحن', '#about'],
  ['منتجاتنا', '#products'],
  ['تواصل معنا', '#contact'],
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <a className="brand" href="#home" aria-label="العودة إلى الرئيسية" onClick={() => setOpen(false)}>
          <span className="brand-mark"><ShoppingBag size={21} strokeWidth={2.2} /></span>
          <span className="brand-word">تهاني</span>
        </a>

        <nav className={`main-nav ${open ? 'is-open' : ''}`} aria-label="التنقل الرئيسي">
          {links.map(([label, href], index) => (
            <a className={index === 0 ? 'nav-link active' : 'nav-link'} href={href} key={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>

        <a className="whatsapp-cta nav-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
          <MessageCircle size={18} />
          <span>تواصل عبر واتساب</span>
        </a>

        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-menu" aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'} onClick={() => setOpen((value) => !value)}>
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
    </header>
  );
}
