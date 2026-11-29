import { useState } from 'react';
import type { Project } from '../types';

const key = 'mirror-mile-projects-v1';

const loadProjects = (): Project[] => {
	try {
		const data = JSON.parse(localStorage.getItem(key) ?? '[]');

		return Array.isArray(data) ? data : [];
	} catch {
		return [];
	}
};

export const useProjects = () => {
	const [projects, setProjects] = useState<Project[]>(loadProjects);

	const save = (next: Project[]) => {
		localStorage.setItem(key, JSON.stringify(next));
		setProjects(next);
	};

	const add = (project: Project) => {
		save([project, ...projects]);
	};

	const remove = (id: string) => {
		save(projects.filter((p) => p.id !== id));
	};

	return {
		projects,
		add,
		remove,
	};
};
