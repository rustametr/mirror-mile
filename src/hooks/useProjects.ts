import { useEffect, useState } from 'react';
import type { Project } from '../types';
import { readProjects, writeProjects } from '../lib/projectStorage';

export const useProjects = () => {
	const [projects, setProjects] = useState<Project[]>([]);
	const [loading, setLoading] = useState(true);
	const [storageError, setStorageError] = useState('');

	useEffect(() => {
		let active = true;

		const load = async () => {
			try {
				const saved = await readProjects();

				if (active) {
					setProjects(saved);
				}
			} catch {
				if (active) {
					setStorageError('Portfolio storage is unavailable in this browser.');
				}
			} finally {
				if (active) {
					setLoading(false);
				}
			}
		};

		void load();

		return () => {
			active = false;
		};
	}, []);

	const save = async (next: Project[]): Promise<void> => {
		if (loading || storageError) {
			throw new Error('Portfolio storage is not ready.');
		}

		await writeProjects(next);
		setProjects(next);
	};

	const add = async (project: Project): Promise<void> => {
		await save([project, ...projects]);
	};

	const update = async (project: Project): Promise<void> => {
		await save(projects.map((item) => item.id === project.id ? project : item));
	};

	const remove = async (id: string): Promise<void> => {
		await save(projects.filter((project) => project.id !== id));
	};

	return {
		projects,
		loading,
		storageError,
		add,
		update,
		remove,
	};
};
