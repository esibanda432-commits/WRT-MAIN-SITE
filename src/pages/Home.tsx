import { useEffect } from 'react';
import Hero from '../components/Hero';
import WhoWeHelp from '../components/WhoWeHelp';
import Capabilities from '../components/Capabilities';
import Services from '../components/Services';
import Execution from '../components/Execution';
import Closing from '../components/Closing';
import { takePending } from '../components/route';

export default function Home() {
  useEffect(() => {
    const id = takePending();
    if (id) setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ block: 'start' });
      if (id === 'who') window.dispatchEvent(new Event('open-industries'));
    }, 60);
    else window.scrollTo({ top: 0 });
  }, []);
  return (<><Hero /><WhoWeHelp /><Capabilities /><Services /><Execution /><Closing /></>);
}
