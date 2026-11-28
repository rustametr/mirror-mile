import type { Config } from '../../types';
import { Eyebrow } from '../atoms/Eyebrow';
import { ServiceRow } from '../molecules/ServiceRow';
const services = [
 ['01','Exterior detailing','Careful hand washing, wheel cleaning and a glossy finish.'],
 ['02','Paint protection','Protective finishing products selected for your vehicle.'],
 ['03','Interior revival','Detailed cleaning and care for a cabin that feels fresh.'],
 ['04','Complete detailing','Interior and exterior care in a single appointment.'],
];
export function Services({config: _config}: {config: Config}) {
 return <section className="section" id="services"><div className="wrap split services-layout">
  <div><Eyebrow>SERVICES</Eyebrow><h2>Craft you can<br/>see yourself in</h2><div className="service-list">{services.map(([number,title,description])=><ServiceRow key={number} number={number} title={title} description={description}/>)}</div></div>
  <div className="service-images"><img src="/images/polish.webp" alt="Machine polishing" loading="lazy"/><img src="/images/interior.webp" alt="Interior detailing" loading="lazy"/></div>
 </div></section>;
}