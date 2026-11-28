import { execution } from '../data/site';

export default function Execution() {
  return (
    <section className="sec sec-exec">
      <div className="wrap">
        <header className="sec-head">
          <span className="sec-n">05</span>
          <div><h2>Execution &amp; delivery</h2><p>How the work moves from plan to result.</p></div>
        </header>
        <div className="exec">
          {execution.map((e, i) => (
            <article key={e.title} className="exec-card reveal" style={{ ['--i' as string]: i }}>
              <span className="exec-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div><h3>{e.title}</h3><p>{e.text}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
