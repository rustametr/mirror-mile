import type { MediaStage, Project, ProjectMedia } from '../types';
import { preparePhoto } from './preparePhoto';

export const mediaStageLabels: Record<MediaStage, string> = {
	before: 'Before',
	after: 'After',
	detail: 'Detail',
};

export const getProjectMedia = (project: Project): ProjectMedia[] => {
	if (project.media?.length) {
		return project.media;
	}

	const media: ProjectMedia[] = [];

	if (project.before) {
		media.push({
			id: project.id + '-before',
			kind: 'image',
			stage: 'before',
			source: project.before,
			name: 'Before photo',
		});
	}

	if (project.after) {
		media.push({
			id: project.id + '-after',
			kind: 'image',
			stage: 'after',
			source: project.after,
			name: 'After photo',
		});
	}

	return media;
};

export const getProjectCover = (project: Project, media: ProjectMedia[]): ProjectMedia | undefined => {
	return (
		media.find((item) => item.id === project.coverId) ??
		media.find((item) => item.kind === 'video') ??
		media.find((item) => item.stage === 'after') ??
		media[0]
	);
};

export const prepareProjectMedia = async (file: File): Promise<ProjectMedia> => {
	const isVideo = ['video/mp4', 'video/webm'].includes(file.type);
	const isImage = ['image/jpeg', 'image/png', 'image/webp'].includes(file.type);

	if (!isVideo && !isImage) {
		throw new Error('Choose JPEG, PNG, WebP, MP4 or WebM files.');
	}

	if (!file.size) {
		throw new Error('The selected file is empty.');
	}

	if (isVideo && file.size > 100 * 1024 * 1024) {
		throw new Error('Videos must be 100 MB or smaller.');
	}

	return {
		id: crypto.randomUUID(),
		kind: isVideo ? 'video' : 'image',
		stage: 'detail',
		source: isVideo ? file.slice(0, file.size, file.type) : await preparePhoto(file),
		name: file.name,
	};
};
