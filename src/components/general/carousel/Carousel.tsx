import { useCallback, useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import './Carousel.css';

type CarouselProps = {
	label: string;
	items: ReactNode[];
};

type CarouselPosition = {
	canGoBack: boolean;
	canGoForward: boolean;
	progress: number;
};

export const Carousel = ({ label, items }: CarouselProps) => {
	const trackRef = useRef<HTMLDivElement>(null);
	const trackId = useId();
	const [position, setPosition] = useState<CarouselPosition>({
		canGoBack: false,
		canGoForward: false,
		progress: 0,
	});

	const updatePosition = useCallback(() => {
		const track = trackRef.current;

		if (!track) {
			return;
		}

		const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
		const scrollLeft = Math.max(0, Math.min(track.scrollLeft, maxScroll));

		setPosition({
			canGoBack: scrollLeft > 2,
			canGoForward: scrollLeft < maxScroll - 2,
			progress: maxScroll > 0 ? scrollLeft / maxScroll : 1,
		});
	}, []);

	useEffect(() => {
		const track = trackRef.current;

		if (!track) {
			return;
		}

		const observer = new ResizeObserver(updatePosition);

		observer.observe(track);
		Array.from(track.children).forEach((child) => observer.observe(child));
		updatePosition();

		return () => observer.disconnect();
	}, [items.length, updatePosition]);

	const scroll = (direction: -1 | 1) => {
		const track = trackRef.current;
		const firstCard = track?.firstElementChild;
		const secondCard = firstCard?.nextElementSibling;

		if (!track || !firstCard) {
			return;
		}

		const step = secondCard
			? secondCard.getBoundingClientRect().left - firstCard.getBoundingClientRect().left
			: firstCard.getBoundingClientRect().width;

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		track.scrollBy({
			left: direction * step,
			behavior: reducedMotion ? 'auto' : 'smooth',
		});
	};

	const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		if (event.target !== event.currentTarget) {
			return;
		}

		if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
			event.preventDefault();
			scroll(event.key === 'ArrowLeft' ? -1 : 1);
		}
	};

	return (
		<div
			className="carousel"
			role="region"
			aria-label={label}
		>
			<div className="carousel-toolbar">
				<span className="carousel-count">
					{items.length} {items.length === 1 ? 'item' : 'items'}
				</span>
				<div className="carousel-controls">
					<button
						type="button"
						className="carousel-arrow"
						aria-label={'Previous ' + label.toLowerCase()}
						aria-controls={trackId}
						disabled={!position.canGoBack}
						onClick={() => scroll(-1)}
					>
						<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
							<path d="M19 12H5M5 12L11 6M5 12L11 18" />
						</svg>
					</button>
					<button
						type="button"
						className="carousel-arrow"
						aria-label={'Next ' + label.toLowerCase()}
						aria-controls={trackId}
						disabled={!position.canGoForward}
						onClick={() => scroll(1)}
					>
						<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
							<path d="M5 12H19M19 12L13 6M19 12L13 18" />
						</svg>
					</button>
				</div>
			</div>
			<div
				id={trackId}
				className="carousel-track"
				ref={trackRef}
				tabIndex={0}
				aria-label={label + ' — scroll horizontally'}
				onScroll={updatePosition}
				onKeyDown={handleKeyDown}
			>
				{items}
			</div>
			{(position.canGoBack || position.canGoForward) && (
				<div className="carousel-indicator" aria-hidden="true">
					<span
						style={{
							width: '25%',
							left: (position.progress * 75) + '%',
						}}
					/>
				</div>
			)}
		</div>
	);
};
