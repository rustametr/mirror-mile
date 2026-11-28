import type { Config, Project } from '../../types';
import { ProjectCard } from '../molecules/ProjectCard';
import { Eyebrow } from '../atoms/Eyebrow';
export function Gallery({ config, projects, galleryError }: { config: Config; projects: Project[]; galleryError: boolean }) {
  return <section className="section dark" id="work"><div className="wrap"><Eyebrow>THE PORTFOLIO</Eyebrow><h2>Results worth reflecting on.</h2><p className="muted">Recent vehicles, real transformations.</p><div className="projects">{projects.map(p => <ProjectCard key={p.id} project={p}/>)}</div>{!projects.length && <div className="empty">{galleryError ? 'Gallery temporarily unavailable.' : 'New transformations coming soon.'} <a href={config.instagram} target="_blank" rel="noreferrer">See our Instagram ↗</a></div>}</div></section>;
}
