import { company } from '../data/site';
import { goSection } from './route';
import markWhite from '../assets/wrt-mark-white.png';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-row">
        <div className="foot-brand"><img src={markWhite} alt="" width="38" height="38" /><div><b>White Raven Tech</b><small>Build · Modernize · Scale</small></div></div>
        <nav className="foot-links" aria-label="Footer">
          <button type="button" onClick={() => goSection('services')}>Services</button>
          <button type="button" onClick={() => goSection('who')}>Industries</button>
          <a href="#/case-studies">Case studies</a>
          <a href={company.careersUrl} target="_blank" rel="noopener noreferrer">Careers</a>
          <a href={company.partnersUrl} target="_blank" rel="noopener noreferrer">Partners</a>
          <a href={`mailto:${company.email}`}>Contact</a>
          <a href={company.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </nav>
      </div>
      <div className="wrap foot-base"><span>{company.locations}</span><span>© {new Date().getFullYear()} White Raven Technologies. Privacy · Legal</span></div>
    </footer>
  );
}
