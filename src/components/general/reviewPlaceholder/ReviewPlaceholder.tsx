import './ReviewPlaceholder.css';

export const ReviewPlaceholder = () => {
	return (
		<article className="review-placeholder">
			<div className="review-placeholder-header">
				<span
					className="review-placeholder-stars"
					aria-hidden="true"
				>
					☆☆☆☆☆
				</span>
				<span className="review-placeholder-source">GOOGLE REVIEWS</span>
			</div>
			<h3>Customer review</h3>
			<p>Verified customer feedback will appear here once Google reviews are connected.</p>
			<div
				className="review-placeholder-lines"
				aria-hidden="true"
			>
				<span />
				<span />
			</div>
			<div className="review-placeholder-author">
				<div
					className="review-placeholder-avatar"
					aria-hidden="true"
				>
					<svg
						viewBox="0 0 24 24"
						fill="none"
					>
						<circle
							cx="12"
							cy="8"
							r="3"
							stroke="currentColor"
							strokeWidth="1.5"
						/>
						<path
							d="M5 20V18A7 7 0 0 1 19 18V20"
							stroke="currentColor"
							strokeWidth="1.5"
						/>
					</svg>
				</div>
				<div>
					<strong>Review placeholder</strong>
					<small>Awaiting customer feedback</small>
				</div>
			</div>
		</article>
	);
};
