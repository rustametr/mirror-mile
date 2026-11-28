import { Link } from 'react-router-dom';
import type { Config } from '../../types';
import { CallButton } from '../molecules/CallButton';
import { Eyebrow } from '../atoms/Eyebrow';
export function Hero({ config }: { config: Config }) {
  return (
    <section className="hero">
      <div className="hero-art" aria-hidden="true">
        <svg viewBox="0 0 900 450" fill="none">
          <defs><linearGradient id="body" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#555"/><stop offset=".5" stopColor="#151515"/><stop offset="1" stopColor="#050505"/></linearGradient><linearGradient id="line"><stop stopColor="#c4a16a" stopOpacity="0"/><stop offset=".5" stopColor="#ecd4a1"/><stop offset="1" stopColor="#c4a16a" stopOpacity="0"/></linearGradient></defs>
          <path d="M40 310 Q50 260 140 240 L245 210 Q320 100 440 105 L580 110 Q650 120 730 218 L825 245 Q875 260 870 320 L820 335 L90 335Z" fill="url(#body)" stroke="#777" strokeWidth="2"/>
          <path d="M270 208 Q345 125 440 125 L570 130 Q625 140 691 211Z" fill="#08090a" stroke="#595959"/>
          <path d="M470 125 L480 211 M100 250 Q470 207 815 250" stroke="#777"/>
          <path d="M65 267 L174 250 L146 273 L65 284 M760 249 L847 267 L850 282 L786 271" fill="#dfc18a" opacity=".8"/>
          <path d="M90 300 L810 300" stroke="url(#line)" strokeWidth="2"/>
          {[200, 720].map(x => <g key={x}><circle cx={x} cy={326} r={70} fill="#090909" stroke="#333" strokeWidth="5"/><circle cx={x} cy={326} r={47} fill="#222" stroke="#777" strokeWidth="3"/>{[0, 60, 120].map(a => <path key={a} d={'M'+(x-39)+' 326 H'+(x+39)} transform={'rotate('+a+' '+x+' 326)'} stroke="#888" strokeWidth="6"/>)}<circle cx={x} cy={326} r={10} fill="#444"/></g>)}
        </svg>
      </div>
      <div className="wrap hero-content"><Eyebrow>PREMIUM MOBILE AUTO DETAILING</Eyebrow><h1>Every mile.<br/><em>Mirror finish.</em></h1><p>Professional detailing, delivered to your driveway. Give your vehicle the attention it deserves without leaving home.</p><div className="actions"><CallButton config={config}/><Link className="button outline" to="/services">Explore services →</Link></div><div className="hero-note">AT YOUR LOCATION &nbsp; / &nbsp; BY APPOINTMENT</div></div>
    </section>
  );
}
