import type { Review, Reviews } from '../types';
import { config } from './config';

// Populate with genuine reviews supplied by the business owner.
// reviewUrl must be the link shared from the individual Google Maps review.
// url is the reviewer's profile link, not the review itself.
// Do not invent missing review links, ratings, author names or text.
const reviews: Review[] = [];

export const googleReviews: Reviews = {
	configured: reviews.length > 0,
	url: config.google,
	reviews,
};
