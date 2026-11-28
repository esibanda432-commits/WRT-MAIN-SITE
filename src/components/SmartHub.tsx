import { useEffect, useState } from 'react';
import { SMART_HUB_URL } from '../data/site';
import raven from '../assets/raven.webp';

// Floating chat launcher, fixed bottom-right: a pulsing raven that opens the Smart Hub.
export default function SmartHub() {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  useEffect(() => { const t = setTimeout(() => setShow(true), 1200); return () => clearTimeout(t); }, []);
  return (
    <div className="hub">
      {show && !dismissed && (
        <div className="hub-label" role="note">
          <button type="button" className="hub-x" aria-label="Dismiss" onClick={() => setDismissed(true)}>×</button>
          <b>Ask a quick question.</b>
          <span>Smart Hub</span>
        </div>
      )}
      <a className="hub-btn" href={SMART_HUB_URL} target="_blank" rel="noopener noreferrer" aria-label="Ask a quick question. Open the White Raven Smart Hub chat">
        <span className="pulse" /><span className="pulse p2" />
        <span className="hub-face"><img src={raven} alt="" /></span>
        <i className="hub-dot" />
      </a>
    </div>
  );
}
