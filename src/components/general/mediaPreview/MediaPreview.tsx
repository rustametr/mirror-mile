import { useEffect, useRef, useState } from 'react';
import type { ProjectMedia } from '../../../types';
import './MediaPreview.css';

type MediaPreviewProps = {
	media: ProjectMedia;
	alt: string;
	fit?: 'cover' | 'contain';
};

export const MediaPreview = ({ media, alt, fit = 'cover' }: MediaPreviewProps) => {
	const [url, setUrl] = useState('');
	const [failed, setFailed] = useState(false);
	const videoRef = useRef<HTMLVideoElement>(null);

	useEffect(() => {
		setFailed(false);

		if (typeof media.source === 'string') {
			setUrl(media.source);

			return;
		}

		const objectUrl = URL.createObjectURL(media.source);
		setUrl(objectUrl);

		return () => URL.revokeObjectURL(objectUrl);
	}, [media.source]);

	useEffect(() => {
		const video = videoRef.current;

		if (!video || typeof IntersectionObserver === 'undefined') {
			return;
		}

		const observer = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) {
				video.pause();
			}
		});

		observer.observe(video);

		return () => observer.disconnect();
	}, [media.kind, url, failed]);

	return (
		<div className={'media-preview media-preview-' + fit}>
			{failed ? (
				<p role="status">This media could not be played or displayed in your browser.</p>
			) : !url ? (
				<p className="muted">Loading media…</p>
			) : media.kind === 'video' ? (
				<video
					key={url}
					ref={videoRef}
					src={url}
					aria-label={alt}
					controls
					playsInline
					preload="metadata"
					onError={() => setFailed(true)}
				>
					Your browser does not support this video.
				</video>
			) : (
				<img
					src={url}
					alt={alt}
					loading="lazy"
					onError={() => setFailed(true)}
				/>
			)}
		</div>
	);
};
