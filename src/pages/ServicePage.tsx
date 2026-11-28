import { useEffect } from 'react';
import { company, services } from '../data/site';
import { Arrow } from '../components/Icons';

const steps = ['Strategy', 'Build', 'Modernize', 'Scale'];

export default function ServicePage({ slug }: { slug: string }) {
  const s = services.find(x => x.slug === slug);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [slug]);
  if (!s) return <section className="page-hero"><div className="wrap"><h1>Service not found</h1><a className="btn btn-red" href="#/">Back home</a></div></section>;
  return (
    <>
      <section className="page-hero"><div className="wrap sp-hero">
        <div><p className="eyebrow"><i />Service {s.n}</p><h1>{s.title}</h1><p className="lead">{s.short}.</p>
          <a className="btn btn-red btn-lg" href={company.consultationUrl} target="_blank" rel="noopener noreferrer">Schedule a consultation <Arrow /></a></div>
        <div className="sp-art" aria-hidden="true"><span className="dia dia1" /><span className="dia dia2" /><span className="svc-num big">{s.n}</span></div>
      </div></section>
      <section className="sec"><div className="wrap sp-grid">
        <div className="sp-card"><h2>The buyer problem</h2><p>{s.problem}</p></div>
        <div className="sp-card"><h2>Capabilities</h2><ul>{s.bullets.map(b => <li key={b}>{b}</li>)}</ul></div>
      </div></section>
      <section className="sec sec-cap"><div className="wrap">
        <h2 className="sp-h">How it works</h2>
        <ol className="steps">{steps.map((t, i) => <li key={t}><span>{String(i + 1).padStart(2, '0')}</span>{t}</li>)}</ol>
      </div></section>
      <section className="sec"><div className="wrap sp-card sp-cta">
        <div><h2>Case studies</h2><p>Relevant case studies are available on request.</p></div>
        <a className="btn btn-outline" href="#/case-studies">View case studies <Arrow /></a>
      </div></section>
      <p className="wrap back"><a href="#/">← Back to home</a></p>
    </>
  );
}
