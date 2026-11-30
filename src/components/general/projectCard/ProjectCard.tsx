import { Link } from 'react-router-dom';
import type { MediaStage, Project } from '../../../types';
import { getProjectCover, getProjectMedia, mediaStageLabels } from '../../../lib/projectMedia';
import { MediaPreview } from '../mediaPreview/MediaPreview';
import './ProjectCard.css';

type ProjectCardProps = {
	project: Project;
};

const previewStages: MediaStage[] = ['before', 'after'];

export const ProjectCard = ({ project }: ProjectCardProps) => {
	const media = getProjectMedia(project);
	const cover = getProjectCover(project, media);
	const videoCount = media.filter((item) => item.kind === 'video').length;

	return (
		<article className="project">
			<div className="photos pair">
				{previewStages.map((stage) => {
					const items = media.filter((item) => item.stage === stage);
					const preview = items.find((item) => item.id === cover?.id)
						?? items.find((item) => item.kind === 'video')
						?? items[0];

					return (
						<figure key={stage}>
							{preview ? (
								<MediaPreview
									media={preview}
									alt={project.title + ' — ' + mediaStageLabels[stage]}
								/>
							) : (
								<div className="project-missing-media">No {stage} media</div>
							)}
							<figcaption>{mediaStageLabels[stage]}</figcaption>
						</figure>
					);
				})}
			</div>
			<div className="project-meta">
				<span>{media.filter((item) => item.stage === 'before').length} before</span>
				<span>{media.filter((item) => item.stage === 'after').length} after</span>
				{videoCount > 0 && (
					<span className="blue">{videoCount} {videoCount === 1 ? 'video' : 'videos'}</span>
				)}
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
