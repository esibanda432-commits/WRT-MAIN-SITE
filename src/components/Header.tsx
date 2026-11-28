import { useEffect, useState } from 'react';
import { company, nav } from '../data/site';
import { goSection } from './route';
import markBlack from '../assets/wrt-mark-black.png';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 8);
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  const click = (item: (typeof nav)[number]) => {
    setOpen(false);
    if (item.section) goSection(item.section);
  };
  return (
    <header className={`site-header ${solid ? 'is-solid' : ''}`}>
      <div className="wrap head-row">
        <a className="brand" href="#/" aria-label="White Raven Tech home" onClick={() => { setOpen(false); window.scrollTo({ top: 0 }); }}>
          <img src={markBlack} alt="" width="40" height="40" />
          <span>White Raven Tech</span>
        </a>
        <nav className={`menu ${open ? 'is-open' : ''}`} aria-label="Main">
          {nav.map(n => n.section ? (
            <button key={n.label} type="button" onClick={() => click(n)}>{n.label}</button>
          ) : (
            <a key={n.label} href={n.href} target={n.external ? '_blank' : undefined} rel={n.external ? 'noopener noreferrer' : undefined} onClick={() => setOpen(false)}>{n.label}</a>
          ))}
          <a className="btn btn-red head-cta" href={company.consultationUrl} target="_blank" rel="noopener noreferrer">Let’s talk</a>
        </nav>
        <button type="button" className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(o => !o)}><i /><i /><i /></button>
      </div>
    </header>
  );
}
