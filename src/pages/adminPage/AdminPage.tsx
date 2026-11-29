import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/general/button/Button';
import type { Project } from '../../types';
import './AdminPage.css';

type AdminPageProps = {
	projects: Project[];
	add: (project: Project) => void;
	remove: (id: string) => void;
};

const readPhoto = (file: File | null): Promise<string> => {
	if (!file || !file.size) {
		return Promise.resolve('');
	}

	if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
		return Promise.reject(new Error('Choose a JPEG, PNG or WebP image.'));
	}

	if (file.size > 1024 * 1024) {
		return Promise.reject(new Error('Use photos smaller than 1 MB for this local demo.'));
	}

	return new Promise((resolve, reject) => {
		const reader = new FileReader();

		reader.onload = () => resolve(String(reader.result));
		reader.onerror = () => reject(new Error('Could not read photo.'));
		reader.readAsDataURL(file);
	});
};

export const AdminPage = ({ projects, add, remove }: AdminPageProps) => {
	const [busy, setBusy] = useState(false);
	const [error, setError] = useState('');

	const publish = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		const form = event.currentTarget;
		const data = new FormData(form);

		setBusy(true);
		setError('');

		try {
			const after = await readPhoto(data.get('after') as File);

			if (!after) {
				throw new Error('An after photo is required.');
			}

			const before = await readPhoto(data.get('before') as File);

			add({
				id: crypto.randomUUID(),
				title: String(data.get('title')).trim(),
				description: String(data.get('description')),
				after,
				before,
				date: new Date().toISOString(),
			});

			form.reset();
		} catch (e) {
			setError(e instanceof Error ? e.message : 'Unable to save project.');
		} finally {
			setBusy(false);
		}
	};

	const deleteProject = (id: string) => {
		try {
			remove(id);
		} catch {
			setError('Unable to delete project.');
		}
	};

	return (
		<main className="admin wrap">
			<Link to="/">← Back to website</Link>
			<h1>Studio dashboard.</h1>
			<p className="muted">
				Local preview only. No authentication; projects are saved in this browser and are not published to other visitors.
			</p>
			<form
				className="panel"
				onSubmit={publish}
			>
				<h2>Add recent work</h2>
				<label>
					Vehicle / project title
					<input
						name="title"
						required
						maxLength={100}
					/>
				</label>
				<label>
					Description
					<textarea
						name="description"
						rows={4}
						maxLength={1000}
					/>
				</label>
				<label>
					After photo
					<input
						type="file"
						name="after"
						accept="image/jpeg,image/png,image/webp"
						required
					/>
				</label>
				<label>
					Before photo
					<input
						type="file"
						name="before"
						accept="image/jpeg,image/png,image/webp"
					/>
				</label>
				<Button disabled={busy}>
					{busy ? 'Saving…' : 'Save locally'}
				</Button>
			</form>
			<h2>Local projects</h2>
			{projects.map((project) => (
				<div
					className="adminrow"
					key={project.id}
				>
					<img
						src={project.after}
						alt=""
					/>
					<span>{project.title}</span>
					<Button
						className="outline"
						onClick={() => deleteProject(project.id)}
					>
						Delete
					</Button>
				</div>
			))}
			{error && (
				<p
					role="alert"
					className="error"
				>
					{error}
				</p>
			)}
		</main>
	);
};
