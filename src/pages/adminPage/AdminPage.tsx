import { useState } from 'react';
import type { FormEvent } from 'react';
import { Button } from '../../components/general/button/Button';
import { Eyebrow } from '../../components/general/eyebrow/Eyebrow';
import { FormField } from '../../components/general/formField/FormField';
import { ProjectMediaEditor } from '../../components/general/projectMediaEditor/ProjectMediaEditor';
import { ProjectCard } from '../../components/general/projectCard/ProjectCard';
import { getProjectCover, getProjectMedia } from '../../lib/projectMedia';
import type { Project, ProjectMedia } from '../../types';
import './AdminPage.css';

type AdminPageProps = {
	projects: Project[];
	add: (project: Project) => Promise<void>;
	update: (project: Project) => Promise<void>;
	remove: (id: string) => Promise<void>;
	loading: boolean;
	storageError: string;
};

export const AdminPage = ({
	projects,
	add,
	update,
	remove,
	loading,
	storageError,
}: AdminPageProps) => {
	const [busy, setBusy] = useState(false);
	const [processing, setProcessing] = useState(false);
	const [error, setError] = useState('');
	const [status, setStatus] = useState('');
	const [editing, setEditing] = useState<Project | null>(null);
	const [title, setTitle] = useState('');
	const [description, setDescription] = useState('');
	const [media, setMedia] = useState<ProjectMedia[]>([]);
	const [coverId, setCoverId] = useState('');
	const disabled = busy || processing || loading || Boolean(storageError);

	const changeMedia = (nextMedia: ProjectMedia[], nextCoverId: string) => {
		setMedia(nextMedia);
		setCoverId(nextCoverId);
	};

	const reset = () => {
		setEditing(null);
		setTitle('');
		setDescription('');
		setMedia([]);
		setCoverId('');
		setError('');
	};

	const edit = (project: Project) => {
		const items = getProjectMedia(project);
		setEditing(project);
		setTitle(project.title);
		setDescription(project.description);
		setMedia(items);
		setCoverId(getProjectCover(project, items)?.id ?? '');
		setError('');
		setStatus('');
		document.getElementById('project-editor')?.scrollIntoView({ behavior: 'smooth' });
	};

	const publish = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		if (disabled) {
			return;
		}

		setError('');
		setStatus('');

		if (!title.trim()) {
			setError('Enter a project title.');

			return;
		}

		if (!media.some((item) => item.stage === 'before') || !media.some((item) => item.stage === 'after')) {
			setError('Add at least one before and one after photo or video.');

			return;
		}

		setBusy(true);

		try {
			const project: Project = {
				id: editing?.id ?? crypto.randomUUID(),
				title: title.trim(),
				description: description.trim(),
				before: '',
				after: '',
				date: editing?.date ?? new Date().toISOString(),
				media,
				coverId: media.some((item) => item.id === coverId) ? coverId : media[0].id,
			};

			if (editing) {
				await update(project);
			} else {
				await add(project);
			}

			reset();
			setStatus(editing ? 'Project updated.' : 'Project added to your local portfolio.');
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : 'Unable to save project.');
		} finally {
			setBusy(false);
		}
	};

	const deleteProject = async (project: Project) => {
		if (disabled || !window.confirm('Delete "' + project.title + '" from your portfolio?')) {
			return;
		}

		setBusy(true);
		setError('');
		setStatus('');

		try {
			await remove(project.id);

			if (editing?.id === project.id) {
				reset();
			}

			setStatus('Project removed.');
		} catch {
			setError('Unable to delete project.');
		} finally {
			setBusy(false);
		}
	};

	return (
		<section className="admin-portfolio">
			<div className="admin-heading">
				<Eyebrow>OWNER DASHBOARD</Eyebrow>
				<h1>Studio <em>dashboard.</em></h1>
				<p className="muted">Manage project pages, photos and videos.</p>
			</div>
			<div className="admin-stats">
				<span className="display blue">{projects.length}</span>
				<span>Portfolio projects</span>
			</div>
			<div className="admin-layout">
				<form
					id="project-editor"
					className="panel admin-project-form"
					onSubmit={publish}
				>
					<h2>{editing ? 'Edit project' : 'Add a project'}</h2>
					<p className="muted">Create a portfolio preview and a dedicated project page.</p>
					<FormField
						label="Vehicle / project title"
						name="title"
						placeholder="e.g. Toyota Camry — Full Detail"
						maxLength={100}
						required
						value={title}
						onChange={(event) => setTitle(event.target.value)}
						disabled={disabled}
					/>
					<label>
						Description
						<textarea
							name="description"
							rows={5}
							maxLength={3000}
							value={description}
							onChange={(event) => setDescription(event.target.value)}
							disabled={disabled}
						/>
					</label>
					<ProjectMediaEditor
						key={editing?.id ?? 'new'}
						media={media}
						coverId={coverId}
						disabled={disabled}
						onChange={changeMedia}
						onBusyChange={setProcessing}
					/>
					<Button type="submit" disabled={disabled}>
						{busy ? 'Saving…' : editing ? 'Save changes' : 'Add to portfolio'}
					</Button>
					{editing && (
						<Button
							type="button"
							className="outline"
							disabled={disabled}
							onClick={reset}
						>
							Cancel editing
						</Button>
					)}
					{loading && <p className="muted">Loading portfolio…</p>}
					{(storageError || error) && <p className="error" role="alert">{storageError || error}</p>}
					{status && <p className="admin-success" role="status">{status}</p>}
				</form>
				<section className="admin-projects" aria-label="Existing portfolio projects">
					<h2>Recent projects</h2>
					{!loading && !projects.length && (
						<p className="admin-empty muted">No projects yet. Add your first detail using the form.</p>
					)}
					<div className="admin-project-list">
						{projects.map((project) => (
							<div className="admin-project-entry" key={project.id}>
								<ProjectCard project={project} />
								<div className="admin-project-actions">
									<Button
										type="button"
										className="outline"
										disabled={disabled}
										onClick={() => edit(project)}
									>
										Edit project
									</Button>
									<Button
										type="button"
										className="outline"
										disabled={disabled}
										onClick={() => void deleteProject(project)}
									>
										Delete project
									</Button>
								</div>
							</div>
						))}
					</div>
				</section>
			</div>
		</section>
	);
};
