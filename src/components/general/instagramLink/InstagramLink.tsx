import './InstagramLink.css';

type InstagramLinkProps = {
	href: string;
};

export const InstagramLink = ({ href }: InstagramLinkProps) => {
	if (!href) {
		return null;
	}

	return (
		<a
			className="instagram-link"
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			aria-label="Mirror Mile on Instagram"
			title="Follow us on Instagram"
		>
			<svg
				viewBox="0 0 24 24"
				fill="none"
				aria-hidden="true"
			>
				<rect
					x="3"
					y="3"
					width="18"
					height="18"
					rx="5"
				/>
				<circle cx="12" cy="12" r="4" />
				<circle
					className="instagram-link-dot"
					cx="17.5"
					cy="6.5"
					r="1"
				/>
			</svg>
		</a>
	);
};
