import type { Config } from '../../types';
import { CallButton } from './CallButton';
import { Eyebrow } from '../atoms/Eyebrow';
export function ServiceCard({ item, config }: { item: string[]; config: Config }) {
  const [n, title, desc, items] = item;
  return <article className="service"><Eyebrow>{n} / SERVICE</Eyebrow><h3>{title}</h3><p>{desc}</p><p className="features">{items}</p><CallButton config={config} label="Get a quote"/></article>;
}
