import type { Config, Project } from '../../../types';
import { ProjectCard } from '../../general/projectCard/ProjectCard';
import { Eyebrow } from '../../general/eyebrow/Eyebrow';
import './Gallery.css';

type GalleryProps = {
	config: Config;
	projects: Project[];
	galleryError: boolean;
};

export const Gallery = ({ config, projects, galleryError }: GalleryProps) => {
	return (
		<section
			className="section dark"
			id="work"
		>
			<div className="wrap">
				<Eyebrow>THE PORTFOLIO</Eyebrow>
				<h2>Results worth reflecting on.</h2>
				<p className="muted">Recent vehicles, real transformations.</p>
				<div className="projects">
					{projects.map((p) => (
						<ProjectCard
							key={p.id}
							project={p}
						/>
					))}
				</div>
				{!projects.length && (
					<div className="empty">
						{galleryError
							? 'Gallery temporarily unavailable.'
							: 'New transformations coming soon.'}{' '}
						<a
							href={config.instagram}
							target="_blank"
							rel="noreferrer"
						>
							See our Instagram ↗
						</a>
					</div>
				)}
			</div>
		</section>
	);
};
