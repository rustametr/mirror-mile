import type { Config, Project } from '../../../types';
import { ProjectCard } from '../../general/projectCard/ProjectCard';
import { Eyebrow } from '../../general/eyebrow/Eyebrow';
import { ProjectPlaceholder } from '../../general/projectPlaceholder/ProjectPlaceholder';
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
					{projects.length > 0 ? (
						projects.map((project) => (
							<ProjectCard
								key={project.id}
								project={project}
							/>
						))
					) : (
						<>
							<ProjectPlaceholder
								number="01"
								title="Exterior detailing"
								description="Exterior cleaning, wheel care and a mirror finish."
							/>
							<ProjectPlaceholder
								number="02"
								title="Interior revival"
								description="Interior cleaning and attention to the finer details."
							/>
							<ProjectPlaceholder
								number="03"
								title="Full detailing"
								description="Complete interior and exterior transformations."
							/>
						</>
					)}
				</div>
				{!projects.length && (
					<div className="gallery-note">
						{galleryError
							? 'Gallery temporarily unavailable.'
							: 'Real before-and-after photos will be added soon.'}{' '}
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
