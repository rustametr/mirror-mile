import { Link, useParams } from 'react-router-dom';
import { Eyebrow } from '../../components/general/eyebrow/Eyebrow';
import { MediaPreview } from '../../components/general/mediaPreview/MediaPreview';
import { getProjectCover, getProjectMedia, mediaStageLabels } from '../../lib/projectMedia';
import type { MediaStage, Project } from '../../types';
import './ProjectPage.css';

type ProjectPageProps = {
	projects: Project[];
	loading: boolean;
	storageError: string;
};

const stages: MediaStage[] = ['before', 'after', 'detail'];

export const ProjectPage = ({ projects, loading, storageError }: ProjectPageProps) => {
	const { projectId } = useParams();
	const project = projects.find((item) => item.id === projectId);

	if (loading || !project) {
		return (
			<main className="wrap project-page">
				<Link className="project-back" to="/#work">← Back to portfolio</Link>
				<h1>{loading ? 'Loading project…' : 'Project unavailable'}</h1>
				{!loading && <p className="muted">{storageError || 'This project is not available in this browser.'}</p>}
			</main>
		);
	}

	const media = getProjectMedia(project);
	const cover = getProjectCover(project, media);

	return (
		<main className="wrap project-page">
			<Link
				className="project-back"
				to="/#work"
			>
				← Back to portfolio
			</Link>
			<Eyebrow>THE PORTFOLIO / PROJECT</Eyebrow>
			<div className="project-page-heading">
				<h1>{project.title}</h1>
				<span className="muted">{media.length} photos &amp; videos</span>
			</div>
			<p className="project-page-description">{project.description}</p>
			{cover && (
				<div className="project-page-cover">
					<MediaPreview
						media={cover}
						alt={project.title + ' — featured media'}
						fit="contain"
					/>
				</div>
			)}
			{stages.map((stage) => {
				const items = media.filter((item) => item.stage === stage);

				if (!items.length && stage === 'detail') {
					return null;
				}

				return (
					<section
						className="project-media-section"
						key={stage}
					>
						<h2>{mediaStageLabels[stage]}</h2>
						{!items.length && <p className="muted">No {stage} media available.</p>}
						<div className="project-media-grid">
							{items.map((item) => (
								<MediaPreview
									key={item.id}
									media={item}
									alt={project.title + ' — ' + mediaStageLabels[stage] + ' ' + item.name}
									fit="contain"
								/>
							))}
						</div>
					</section>
				);
			})}
			<div className="project-page-cta">
				<h2>Ready for your own transformation?</h2>
				<Link
					className="button primary"
					to="/#contact"
				>
					Book your detail
				</Link>
			</div>
		</main>
	);
};
