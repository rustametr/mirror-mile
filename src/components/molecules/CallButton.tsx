import type { Config } from '../../types';
import { ButtonLink } from '../atoms/Button';
export function CallButton({ config, label = 'Call for a quote' }: { config: Config; label?: string }) {
  return config.phone ? (
    <ButtonLink href={'tel:' + config.phone.replace(/[^+\d]/g, '')}>☎ &nbsp; {label}</ButtonLink>
  ) : (
    <ButtonLink href={config.instagram} target="_blank" rel="noreferrer">Message us ↗</ButtonLink>
  );
}
