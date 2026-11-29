import './FeatureCard.css';

type FeatureCardProps = {
	title: string;
	description: string;
};

export const FeatureCard = ({ title, description }: FeatureCardProps) => {
	return (
		<article className="feature-card">
			<span className="accent-line" />
			<h3>{title}</h3>
			<p>{description}</p>
		</article>
	);
};
