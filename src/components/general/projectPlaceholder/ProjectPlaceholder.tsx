import './ProjectPlaceholder.css';

type ProjectPlaceholderProps = {
	number: string;
	title: string;
	description: string;
};

export const ProjectPlaceholder = ({
	number,
	title,
	description,
}: ProjectPlaceholderProps) => {
	return (
		<article className="project-placeholder">
			<div className="project-placeholder-images">
				{['Before', 'After'].map((label) => (
					<div
						className="project-placeholder-image"
						key={label}
					>
						<svg
							viewBox="0 0 48 40"
							fill="none"
							aria-hidden="true"
						>
							<rect
								x="5"
								y="5"
								width="38"
								height="30"
								rx="2"
								stroke="currentColor"
								strokeWidth="1.5"
							/>
							<circle
								cx="16"
								cy="14"
								r="3"
								stroke="currentColor"
								strokeWidth="1.5"
							/>
							<path
								d="M6 29 L18 19 L25 25 L32 17 L42 28"
								stroke="currentColor"
								strokeWidth="1.5"
							/>
						</svg>
						<span>Photo coming soon</span>
						<span className="project-placeholder-label">{label}</span>
					</div>
				))}
			</div>
			<div className="project-placeholder-body">
				<div className="project-placeholder-meta">
					<span className="display blue">{number}</span>
					<span>PORTFOLIO PREVIEW</span>
				</div>
				<h3>{title}</h3>
				<p>{description}</p>
			</div>
		</article>
	);
};
