import type { IconName } from '../data/site';

// Refined two-tone line illustrations for the four business problems.
// Main strokes use currentColor; accents use the brand red (lightened for dark backgrounds).
const A = '#ff6f7a';
export default function IssueIcon({ name }: { name: IconName }) {
  const common = { fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 72 72" className="issue-svg" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.7" {...common}>
        {name === 'aging' && (<>
          <rect x="8" y="10" width="38" height="15" rx="2.5" /><rect x="8" y="30" width="38" height="15" rx="2.5" />
          <path d="M14 17.5h14M14 37.5h14" /><circle cx="39" cy="17.5" r="1.4" /><circle cx="39" cy="37.5" r="1.4" />
          <path d="M20 45v8M32 45v8M14 53h24" />
        </>)}
        {name === 'disconnected' && (<>
          <path d="M8 16c0-3 14-3 14 0v22c0 3-14 3-14 0z" /><path d="M8 16c0 3 14 3 14 0M8 27c0 3 14 3 14 0" />
          <path d="M50 34c0-3 14-3 14 0v22c0 3-14 3-14 0z" /><path d="M50 34c0 3 14 3 14 0M50 45c0 3 14 3 14 0" />
          <path d="M22 27h6M44 45h-6" />
        </>)}
        {name === 'manual' && (<>
          <rect x="9" y="8" width="38" height="50" rx="3" />
          <path d="M9 22h38M9 34h38M9 46h38M24 22v36M36 22v36" />
        </>)}
        {name === 'risk' && (<>
          <path d="M36 7l22 8v17c0 14-10 24-22 31C24 56 14 46 14 32V15z" />
          <path d="M26 32l-5 5 5 5M46 32l5 5-5 5" opacity=".0" />
        </>)}
      </g>
      <g stroke={A} strokeWidth="2" {...common}>
        {name === 'aging' && (<><circle cx="50" cy="50" r="13" fill="#0e2327" /><path d="M50 43v7l5 3" /></>)}
        {name === 'disconnected' && (<><path d="M31 22l10 28" /><path d="M31 36h2M39 36h2" opacity="0" /></>)}
        {name === 'manual' && (<><path d="M44 60l4-12 16-16 8 8-16 16z" fill="#0e2327" /><path d="M58 38l8 8" /></>)}
        {name === 'risk' && (<><path d="M36 22v15" /><circle cx="36" cy="45" r="1.2" fill={A} /></>)}
      </g>
    </svg>
  );
}
