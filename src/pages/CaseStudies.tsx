import { useEffect } from 'react';
import { company, industries } from '../data/site';
import { Arrow } from '../components/Icons';
import Photo from '../components/Photo';

export default function CaseStudies({ slug }: { slug?: string }) {
  useEffect(() => {
    if (slug) setTimeout(() => document.getElementById(slug)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    else window.scrollTo({ top: 0 });
  }, [slug]);
  return (
    <>
      <section className="page-hero"><div className="wrap">
        <p className="eyebrow"><i />Case studies</p>
        <h1>Experience across five sectors.</h1>
        <p className="lead">Detailed case studies are shared once client permissions are confirmed. Choose a sector to request the ones relevant to you.</p>
      </div></section>
      <section className="sec"><div className="wrap cs-list">
        {industries.map(ind => (
          <article key={ind.slug} id={ind.slug} className={`cs ${slug === ind.slug ? 'is-focus' : ''}`}>
            <Photo id={ind.photo} w={500} className="cs-photo" />
            <div className="cs-body"><h2>{ind.title}</h2><p>{ind.text}</p><ul>{ind.tags.map(t => <li key={t}>{t}</li>)}</ul></div>
            <a className="btn btn-red" href={`mailto:${company.email}?subject=${encodeURIComponent('Case study request: ' + ind.title)}`}>Request case studies <Arrow /></a>
          </article>
        ))}
      </div></section>
    </>
  );
}
