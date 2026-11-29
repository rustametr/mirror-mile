import type { ReactNode } from 'react';

type EyebrowProps = {
	children: ReactNode;
};

export const Eyebrow = ({ children }: EyebrowProps) => {
	return (
		<p className="eyebrow">
			{children}
		</p>
	);
};
