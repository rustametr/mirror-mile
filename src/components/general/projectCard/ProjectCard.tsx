import { Link } from 'react-router-dom';
import type { Project } from '../../../types';
import { getProjectCover, getProjectMedia, mediaStageLabels } from '../../../lib/projectMedia';
import { MediaPreview } from '../mediaPreview/MediaPreview';
import './ProjectCard.css';

type ProjectCardProps = {
	project: Project;
};

export const ProjectCard = ({ project }: ProjectCardProps) => {
	const media = getProjectMedia(project);
	const cover = getProjectCover(project, media);
	const before = media.find((item) => item.stage === 'before' && item.kind === 'image');
	const pair = cover?.kind === 'image' && cover.stage === 'after' && before;
	const videoCount = media.filter((item) => item.kind === 'video').length;

	return (
		<article className="project">
			<div className={'photos ' + (pair ? 'pair' : '')}>
				{pair && before && (
					<figure>
						<MediaPreview
							media={before}
							alt={project.title + ' before detailing'}
						/>
						<figcaption>BEFORE</figcaption>
					</figure>
				)}
				{cover && (
					<figure>
						<MediaPreview
							media={cover}
							alt={project.title + ' — ' + mediaStageLabels[cover.stage]}
						/>
						<figcaption>{mediaStageLabels[cover.stage]}</figcaption>
					</figure>
				)}
			</div>
			<div className="project-meta">
				<span>{media.length} media {media.length === 1 ? 'item' : 'items'}</span>
				{videoCount > 0 && <span className="blue">{videoCount} {videoCount === 1 ? 'video' : 'videos'}</span>}
			</div>
			<h3>{project.title}</h3>
			<p className="project-description">{project.description}</p>
			<Link
				className="project-view-link"
				to={'/projects/' + encodeURIComponent(project.id)}
				aria-label={'View project: ' + project.title}
			>
				View project <span aria-hidden="true">↗</span>
			</Link>
		</article>
	);
};
