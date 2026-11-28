import { capabilities } from '../data/site';

export default function Capabilities() {
  return (
    <section id="approach" className="sec sec-cap">
      <div className="bg-ridge" aria-hidden="true" /><div className="wrap">
        <header className="sec-head">
          <span className="sec-n">03</span>
          <div><h2>What we do</h2><p>A plain-language bridge from client problems to our eight detailed services.</p></div>
        </header>
        <div className="caps">
          {capabilities.map((c, i) => (
            <article key={c.title} className="cap reveal" style={{ ['--i' as string]: i }}>
              <span className="cap-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <small>{c.services}</small>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
