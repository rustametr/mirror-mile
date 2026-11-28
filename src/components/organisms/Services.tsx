import type { Config } from '../../types';
import { packages } from '../../data/packages';
import { ServiceCard } from '../molecules/ServiceCard';
import { Eyebrow } from '../atoms/Eyebrow';
export function Services({ config }: { config: Config }) {
  return <section className="wrap section" id="services"><Eyebrow>THE DETAILING MENU</Eyebrow><h2>Care for every kind of drive.</h2><p className="muted">Choose your level of care. Contact us for a personalized quote based on your vehicle and its condition.</p><div className="services">{packages.map(item => <ServiceCard key={item[0]} item={item} config={config}/>)}</div></section>;
}
