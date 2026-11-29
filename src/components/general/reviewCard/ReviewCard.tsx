import type { Review } from '../../../types';
import { Stars } from '../stars/Stars';
import './ReviewCard.css';

type ReviewCardProps = {
	review: Review;
};

export const ReviewCard = ({ review: r }: ReviewCardProps) => {
	return (
		<article className="review">
			<Stars rating={r.rating} />
			<p>{r.text}</p>
			<div className="review-author">
				{r.photo && (
					<img
						src={r.photo}
						alt=""
						referrerPolicy="no-referrer"
					/>
				)}
				{r.url ? (
					<a
						href={r.url}
						target="_blank"
						rel="noreferrer"
					>
						{r.name}
					</a>
				) : (
					r.name
				)}
			</div>
			<small>{r.time} · Google Maps</small>
		</article>
	);
};
