import type { Review } from '../../../types';
import { Stars } from '../stars/Stars';
import './ReviewCard.css';

type ReviewCardProps = {
	review: Review;
};

export const ReviewCard = ({ review }: ReviewCardProps) => {
	return (
		<article className="review">
			<Stars rating={review.rating} />
			<p>{review.text || 'Rating only'}</p>
			<div className="review-author">
				{review.photo && (
					<img
						src={review.photo}
						alt=""
						referrerPolicy="no-referrer"
					/>
				)}
				{review.url ? (
					<a
						className="review-author-link"
						href={review.url}
						target="_blank"
						rel="noopener noreferrer"
					>
						{review.name}
					</a>
				) : (
					review.name
				)}
			</div>
			<small>{review.time} · Google Maps</small>
			{review.reviewUrl && (
				<a
					className="review-original-link"
					href={review.reviewUrl}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={'Read ' + review.name + '’s original Google review'}
				>
					Read original review ↗
				</a>
			)}
		</article>
	);
};
