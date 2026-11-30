import type { Config, Reviews } from '../../../types';
import { ReviewCard } from '../../general/reviewCard/ReviewCard';
import { Eyebrow } from '../../general/eyebrow/Eyebrow';
import { ReviewPlaceholder } from '../../general/reviewPlaceholder/ReviewPlaceholder';
import { Carousel } from '../../general/carousel/Carousel';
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
	const cards = reviews?.reviews.length
		? reviews.reviews.map((review, index) => (
			<ReviewCard
				key={index}
				review={review}
			/>
		))
		: Array.from({ length: 6 }, (_, index) => (
			<ReviewPlaceholder key={index} />
		));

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
			<Carousel
				label="Reviews"
				items={cards}
			/>
			{!reviews?.reviews.length && (
				<p className="muted reviews-note">
					{reviewError
						? 'Google reviews are temporarily unavailable.'
						: 'Read our customer reviews directly on Google while the website review feed is being connected.'}
				</p>
			)}
			{(reviews?.url || config.google) && (
				<a
					className="button outline"
					href={reviews?.url || config.google}
					target="_blank"
					rel="noreferrer"
				>
					Read all reviews on Google ↗
				</a>
			)}
		</section>
	);
};
