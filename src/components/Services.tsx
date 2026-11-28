import { services } from '../data/site';
import { Arrow } from './Icons';
import Photo from './Photo';
import amblik from '../assets/amblik-wordmark.svg';

export default function Services() {
  return (
    <section id="services" className="sec sec-services">
      <div className="wrap">
        <header className="sec-head">
          <span className="sec-n">04</span>
          <div><h2>Our services</h2><p>Eight services across strategy, software and delivery. Each has its own page.</p></div>
        </header>
        <div className="svc-grid">
          {services.map((s, i) => (
            <a key={s.slug} className="svc reveal" href={`#/services/${s.slug}`} style={{ ['--i' as string]: i % 2 }}>
              <div className="svc-vis" aria-hidden="true">
                {s.photo ? <Photo id={s.photo} w={700} className="svc-photo" alt={s.title} /> : (<div className="svc-brand"><img src={amblik} alt="Ämblik" /></div>)}
                <span className="svc-badge">{s.n}</span>
              </div>
              <div className="svc-body">
                <span className="svc-n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.short}</p>
                <span className="link">View service page <Arrow /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
