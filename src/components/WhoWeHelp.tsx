import { useState } from 'react';
import { industries, issues } from '../data/site';
import Photo from './Photo';
import IssueIcon from './IssueIcon';
import { Arrow } from './Icons';

// Industries are the main point; the problems we solve sit in a smooth dropdown beneath.
export default function WhoWeHelp() {
  const [open, setOpen] = useState(false);
  return (
    <section id="who" className="sec sec-who">
      <div className="bg-lat" aria-hidden="true" />
      <div className="wrap">
        <header className="sec-head">
          <div><h2>Who we help</h2><p>Five sectors where we have worked, from plant floors to software teams. Each has its own case studies.</p></div>
        </header>

        <div className="inds main">
          {industries.map((ind, i) => (
            <article key={ind.slug} className="ind reveal" style={{ ['--i' as string]: i }}>
              <Photo id={ind.photo} w={800} className="ind-photo" alt={ind.title} />
              <div className="ind-shade" />
              <div className="ind-body">
                <h3>{ind.title}</h3>
                <p>{ind.text}</p>
                <a className="btn btn-red btn-sm" href={`#/case-studies/${ind.slug}`}>Case studies <Arrow /></a>
              </div>
            </article>
          ))}
        </div>

        <button type="button" className={`ind-toggle ${open ? 'is-open' : ''}`} aria-expanded={open} aria-controls="issue-panel" onClick={() => setOpen(o => !o)}>
          <span className="ind-toggle-text"><b>Problems we solve</b><small>Four challenges we hear most. Open to see each one.</small></span>
          <span className="ind-count">04</span>
          <span className="chev" aria-hidden="true" />
        </button>
        <div id="issue-panel" className={`ind-panel ${open ? 'is-open' : ''}`}>
          <div className="ind-inner">
            <div className="issues">
              {issues.map((it, i) => (
                <article key={it.title} className="issue" style={{ ['--i' as string]: i }}>
                  <div className="issue-badge" aria-hidden="true"><span className="dm" /><IssueIcon name={it.icon} /></div>
                  <h3>{it.title}</h3>
                  <p className="issue-text">{it.text}</p>
                  <p className="issue-detail">{it.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
