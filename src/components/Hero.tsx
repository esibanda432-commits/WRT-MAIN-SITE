import { company } from '../data/site';
import hero from '../assets/hero.jpg';

// The approved hero artwork, exactly as supplied, with a live link over its call-to-action.
export default function Hero() {
  return (
    <section className="hero" aria-label="White Raven Tech: from complexity to impact">
      <img src={hero} alt="White Raven Tech. From complexity to impact. Strategy. Software. Delivery. A long-term technology partner for a more capable tomorrow." />
      <a className="hero-cta" href={company.consultationUrl} target="_blank" rel="noopener noreferrer" aria-label="Let’s build what’s next" />
    </section>
  );
}
