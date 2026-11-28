import { useState } from 'react';
import { photoUrl } from '../data/site';

// Stock photograph with a branded dark fallback so a slow or blocked image never leaves a gap.
export default function Photo({ id, w = 900, className = '', alt = '' }: { id: string; w?: number; className?: string; alt?: string }) {
  const [bad, setBad] = useState(false);
  return (
    <div className={`photo ${className}`}>
      {!bad && <img src={photoUrl(id, w)} alt={alt} loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={() => setBad(true)} />}
    </div>
  );
}
