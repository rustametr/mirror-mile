import type { Config, Reviews } from '../../../types';
import { ReviewCard } from '../../general/reviewCard/ReviewCard';
import { Eyebrow } from '../../general/eyebrow/Eyebrow';
import './ReviewsSection.css';

type ReviewsSectionProps = {
	config: Config;
	reviews: Reviews | null;
	reviewError: boolean;
};

export const ReviewsSection = ({
	config,
	reviews,
	reviewError,
}: ReviewsSectionProps) => {
	return (
		<section
			className="wrap section"
			id="reviews"
		>
			<Eyebrow>CUSTOMER EXPERIENCES</Eyebrow>
			<h2>What our customers say.</h2>
			{reviews?.rating && (
				<p className="rating">
					★ {reviews.rating.toFixed(1)}{' '}
					<span>· {reviews.count} Google reviews</span>
				</p>
			)}
			<div className="reviews">
				{reviews?.reviews.map((r, i) => (
					<ReviewCard
						key={i}
						review={r}
					/>
				))}
			</div>
			{!reviews?.reviews.length && (
				<p className="muted">
					{reviewError
						? 'Google reviews are temporarily unavailable.'
						: 'Customer reviews will appear here once our Google profile is connected.'}
				</p>
			)}
			{(reviews?.url || config.google) && (
				<a
					className="button outline"
					href={reviews?.url || config.google}
					target="_blank"
					rel="noreferrer"
				>
					View on Google Maps ↗
				</a>
			)}
		</section>
	);
};
