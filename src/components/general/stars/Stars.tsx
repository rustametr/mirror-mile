import './Stars.css';

type StarsProps = {
	rating: number;
};

export const Stars = ({ rating }: StarsProps) => {
	const n = Math.max(0, Math.min(5, Math.round(rating)));

	return (
		<div
			className="stars"
			aria-label={n + ' out of 5 stars'}
		>
			{'★'.repeat(n)}
			{'☆'.repeat(5 - n)}
		</div>
	);
};
