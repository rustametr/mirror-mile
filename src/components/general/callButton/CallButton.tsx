import type { Config } from '../../../types';
import { ButtonLink } from '../button/Button';
import './CallButton.css';

type CallButtonProps = {
	config: Config;
	label?: string;
};

export const CallButton = ({
	config,
	label = 'Call for a quote',
}: CallButtonProps) => {
	return (
		config.phone ? (
			<ButtonLink href={'tel:' + config.phone.replace(/[^+\d]/g, '')}>
				☎ &nbsp; {label}
			</ButtonLink>
		) : (
			<ButtonLink
				href={config.instagram}
				target="_blank"
				rel="noreferrer"
			>
				Message us ↗
			</ButtonLink>
		)
	);
};
