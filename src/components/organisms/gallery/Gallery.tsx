import type { Config, Project } from '../../../types';
import { ProjectCard } from '../../general/projectCard/ProjectCard';
import { Eyebrow } from '../../general/eyebrow/Eyebrow';
import { ProjectPlaceholder } from '../../general/projectPlaceholder/ProjectPlaceholder';
import { Carousel } from '../../general/carousel/Carousel';
import './Gallery.css';

type GalleryProps = {
	config: Config;
	projects: Project[];
	galleryError: boolean;
};

const placeholders = [
	{ title: 'Exterior detailing', description: 'Exterior cleaning, wheel care and a mirror finish.' },
	{ title: 'Interior revival', description: 'Interior cleaning and attention to the finer details.' },
	{ title: 'Full detailing', description: 'Complete interior and exterior transformations.' },
	{ title: 'Interior reset', description: 'A refreshed cabin and carefully cleaned surfaces.' },
	{ title: 'Quick shine', description: 'Regular care for a clean, polished vehicle.' },
	{ title: 'Premium deep clean', description: 'Extra attention to the areas that need it most.' },
];

export const Gallery = ({ config, projects, galleryError }: GalleryProps) => {
	const cards = projects.length > 0
		? projects.map((project) => (
			<ProjectCard
				key={project.id}
				project={project}
			/>
		))
		: placeholders.map(({ title, description }, index) => (
			<ProjectPlaceholder
				key={title}
				number={String(index + 1).padStart(2, '0')}
				title={title}
				description={description}
			/>
		));

	return (
		<section
			className="section dark"
			id="work"
		>
			<div className="wrap">
				<Eyebrow>THE PORTFOLIO</Eyebrow>
				<h2>Results worth reflecting on.</h2>
				<p className="muted">Recent vehicles, real transformations.</p>
				<Carousel
					label="Projects"
					items={cards}
				/>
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
