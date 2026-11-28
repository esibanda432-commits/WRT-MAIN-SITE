import { useMemo } from 'react';
import { company } from '../data/site';
import { ridge } from './nordic';
import { Arrow } from './Icons';
import raven from '../assets/raven.webp';
import closing from '../assets/closing.jpg';

export default function Closing() {
  const rs = useMemo(() => [ridge(5, 150, .75), ridge(17, 110, .6), ridge(29, 80, .5)], []);
  return (
    <>
    <section id="contact" className="closing-img" aria-label="Ready to turn your ambitions into impact?">
      <img src={closing} alt="Ready to turn your ambitions into impact? Let’s talk about your goals and how White Raven Tech can help." />
      <a className="closing-cta" href={company.consultationUrl} target="_blank" rel="noopener noreferrer" aria-label="Schedule a conversation" />
    </section>
    <section className="closing closing-m">
      <div className="closing-bg" aria-hidden="true">
        {rs.map((d, i) => <svg key={i} className={`cr r${i + 1}`} viewBox="0 0 1000 200" preserveAspectRatio="none"><path d={d} /></svg>)}
        <img className="closing-raven" src={raven} alt="" />
      </div>
      <div className="wrap closing-copy">
        <h2>Ready to turn your ambitions into impact?</h2>
        <p>Let’s talk about your goals and how White Raven Tech can help.</p>
        <a className="btn btn-red btn-lg" href={company.consultationUrl} target="_blank" rel="noopener noreferrer">Schedule a conversation <Arrow /></a>
      </div>
    </section>
    </>
  );
}
