import type { Project } from '../../../types';
import './ProjectCard.css';

type ProjectCardProps = {
	project: Project;
};

export const ProjectCard = ({ project: p }: ProjectCardProps) => {
	return (
		<article className="project">
			<div className={'photos ' + (p.before ? 'pair' : '')}>
				{p.before && (
					<figure>
						<img
							src={p.before}
							alt={p.title + ' before detailing'}
							loading="lazy"
						/>
						<figcaption>BEFORE</figcaption>
					</figure>
				)}
				<figure>
					<img
						src={p.after}
						alt={p.title + ' after detailing'}
						loading="lazy"
					/>
					<figcaption>AFTER</figcaption>
				</figure>
			</div>
			<h3>{p.title}</h3>
			<p>{p.description}</p>
		</article>
	);
};
