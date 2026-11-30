import type { Project } from '../types';

const DATABASE = 'mirror-mile-portfolio';
const STORE = 'portfolio';
const RECORD = 'projects';
const LEGACY_KEY = 'mirror-mile-projects-v1';

const openDatabase = (): Promise<IDBDatabase> => {
	return new Promise((resolve, reject) => {
		const request = indexedDB.open(DATABASE, 1);

		request.onupgradeneeded = () => {
			const database = request.result;

			if (!database.objectStoreNames.contains(STORE)) {
				database.createObjectStore(STORE);
			}
		};

		request.onsuccess = () => resolve(request.result);
		request.onerror = () => reject(request.error ?? new Error('Cannot open portfolio storage.'));
	});
};

const readLegacyProjects = (): Project[] => {
	try {
		const data = JSON.parse(localStorage.getItem(LEGACY_KEY) ?? '[]');

		return Array.isArray(data) ? data : [];
	} catch {
		return [];
	}
};

export const writeProjects = async (projects: Project[]): Promise<void> => {
	const database = await openDatabase();

	try {
		await new Promise<void>((resolve, reject) => {
			const transaction = database.transaction(STORE, 'readwrite');

			transaction.oncomplete = () => resolve();
			transaction.onerror = () => reject(transaction.error ?? new Error('Cannot save projects.'));
			transaction.onabort = () => reject(transaction.error ?? new Error('Portfolio save was interrupted.'));

			transaction.objectStore(STORE).put(projects, RECORD);
		});
	} finally {
		database.close();
	}
};

export const readProjects = async (): Promise<Project[]> => {
	const database = await openDatabase();
	let saved: Project[] | undefined;

	try {
		saved = await new Promise<Project[] | undefined>((resolve, reject) => {
			const request = database.transaction(STORE, 'readonly').objectStore(STORE).get(RECORD);

			request.onsuccess = () => resolve(request.result);
			request.onerror = () => reject(request.error ?? new Error('Cannot load projects.'));
		});
	} finally {
		database.close();
	}

	if (Array.isArray(saved)) {
		return saved;
	}

	const legacy = readLegacyProjects();

	if (legacy.length) {
		await writeProjects(legacy);
	}

	return legacy;
};
