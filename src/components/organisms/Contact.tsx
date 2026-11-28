import type { Config } from '../../types';
import { CallButton } from '../molecules/CallButton';
import { Eyebrow } from '../atoms/Eyebrow';
export function Contact({ config }: { config: Config }) {
  return <section id="contact" className="contact"><div className="wrap"><Eyebrow>LET'S GET YOUR CAR LOOKING ITS BEST</Eyebrow><h2>Ready for a mirror finish?</h2><p>Contact us for availability, pricing and service areas.</p><CallButton config={config}/> {config.phone && <p><a href={'tel:' + config.phone}>{config.phone}</a></p>}<div className="social"><a href={config.instagram} target="_blank" rel="noreferrer">Instagram ↗</a>{config.facebook && <a href={config.facebook} target="_blank" rel="noreferrer">Facebook ↗</a>}{config.google && <a href={config.google} target="_blank" rel="noreferrer">Google ↗</a>}</div></div></section>;
}
