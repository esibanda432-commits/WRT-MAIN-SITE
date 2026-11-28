import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import SmartHub from './components/SmartHub';
import Home from './pages/Home';
import CaseStudies from './pages/CaseStudies';
import ServicePage from './pages/ServicePage';
import { usePath } from './components/route';

export default function App() {
  const path = usePath();
  // Fade-in on scroll
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    const t = setTimeout(() => document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el)), 50);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [path]);

  let page;
  if (path.startsWith('/case-studies')) page = <CaseStudies slug={path.split('/')[2]} />;
  else if (path.startsWith('/services/')) page = <ServicePage slug={path.split('/')[2]} />;
  else page = <Home />;
  return (<><Header /><main>{page}</main><Footer /><SmartHub /></>);
}
