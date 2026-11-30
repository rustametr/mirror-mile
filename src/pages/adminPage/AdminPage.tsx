import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/general/button/Button';
import { Eyebrow } from '../../components/general/eyebrow/Eyebrow';
import { FormField } from '../../components/general/formField/FormField';
import { PhotoField } from '../../components/general/photoField/PhotoField';
import { ProjectCard } from '../../components/general/projectCard/ProjectCard';
import { preparePhoto } from '../../lib/preparePhoto';
import type { Project } from '../../types';
import './AdminPage.css';

type AdminPageProps = {
	projects: Project[];
	add: (project: Project) => Promise<void>;
	remove: (id: string) => Promise<void>;
	loading: boolean;
	storageError: string;
	onLogout: () => void;
};

export const AdminPage = ({
	projects,
	add,
	remove,
	loading,
	storageError,
	onLogout,
}: AdminPageProps) => {
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState('');
	const [status, setStatus] = useState('');
	const [formVersion, setFormVersion] = useState(0);
	const disabled = busy || loading || Boolean(storageError);

	const publish = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		if (disabled) {
			return;
		}

		const data = new FormData(event.currentTarget);
		const title = String(data.get('title') ?? '').trim();

		setError('');
		setStatus('');

		if (!title) {
			setError('Enter a project title.');

			return;
		}

		setBusy(true);

		try {
			const after = await preparePhoto(data.get('after') as File | null);

			if (!after) {
				throw new Error('An after photo is required.');
			}

			const before = await preparePhoto(data.get('before') as File | null);

			await add({
				id: crypto.randomUUID(),
				title,
				description: String(data.get('description') ?? '').trim(),
				after,
				before,
				date: new Date().toISOString(),
			});

			setFormVersion((version) => version + 1);
			setStatus('Project saved. It is now visible in your local portfolio.');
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
			setStatus('Project removed from your local portfolio.');
		} catch {
			setError('Unable to delete project.');
		} finally {
			setBusy(false);
		}
	};

	return (
		<main className="admin admin-page wrap">
			<div className="admin-toolbar">
				<Link className="admin-brand display" to="/">
					MIRROR<span className="blue">MILE</span>
				</Link>
				<div className="admin-actions">
					<Link
						className="button outline"
						to="/gallery"
					>
						View portfolio ↗
					</Link>
					<Button
						className="outline"
						onClick={onLogout}
						disabled={busy}
					>
						Sign out
					</Button>
				</div>
			</div>
			<div className="admin-heading">
				<Eyebrow>OWNER DASHBOARD</Eyebrow>
				<h1>Studio <em>dashboard.</em></h1>
				<p className="muted">Manage your recent detailing work.</p>
			</div>
			<div className="admin-notice">
				<strong>Local development mode</strong>
				<p>
					Projects are stored in this browser and are not published to other visitors.
					Production authentication and shared storage are not connected.
				</p>
			</div>
			<div className="admin-stats">
				<span className="display blue">{projects.length}</span>
				<span>Portfolio projects</span>
			</div>
			<div className="admin-layout">
				<form
					className="panel admin-project-form"
					key={formVersion}
					onSubmit={publish}
				>
					<h2>Add a project</h2>
					<p className="muted">Upload your recent before-and-after work.</p>
					<FormField
						label="Vehicle / project title"
						name="title"
						placeholder="e.g. Toyota Camry — Full Detail"
						maxLength={100}
						required
						disabled={disabled}
					/>
					<label>
						Description
						<textarea
							name="description"
							rows={4}
							maxLength={1000}
							placeholder="Describe the work performed..."
							disabled={disabled}
						/>
					</label>
					<div className="admin-photo-grid">
						<PhotoField
							name="before"
							label="Before photo"
							disabled={disabled}
						/>
						<PhotoField
							name="after"
							label="After photo"
							required
							disabled={disabled}
						/>
					</div>
					<Button
						type="submit"
						disabled={disabled}
					>
						{busy ? 'Saving…' : 'Add to portfolio'}
					</Button>
					{loading && <p className="muted">Loading portfolio…</p>}
					{(storageError || error) && (
						<p
							className="error"
							role="alert"
						>
							{storageError || error}
						</p>
					)}
					{status && (
						<p
							className="admin-success"
							role="status"
						>
							{status}
						</p>
					)}
				</form>
				<section
					className="admin-projects"
					aria-label="Existing portfolio projects"
				>
					<h2>Recent projects</h2>
					{!loading && !projects.length && (
						<p className="admin-empty muted">No projects yet. Add your first detail using the form.</p>
					)}
					<div className="admin-project-list">
						{projects.map((project) => (
							<div
								className="admin-project-entry"
								key={project.id}
							>
								<ProjectCard project={project} />
								<Button
									className="outline"
									disabled={disabled}
									onClick={() => void deleteProject(project)}
								>
									Delete project
								</Button>
							</div>
						))}
					</div>
				</section>
			</div>
		</main>
	);
};
