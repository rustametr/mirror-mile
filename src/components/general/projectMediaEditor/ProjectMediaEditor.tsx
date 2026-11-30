import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import type { MediaStage, ProjectMedia } from '../../../types';
import { prepareProjectMedia, mediaStageLabels } from '../../../lib/projectMedia';
import { MediaPreview } from '../mediaPreview/MediaPreview';
import { Button } from '../button/Button';
import './ProjectMediaEditor.css';

type ProjectMediaEditorProps = {
	media: ProjectMedia[];
	coverId: string;
	disabled: boolean;
	onChange: (media: ProjectMedia[], coverId: string) => void;
	onBusyChange: (busy: boolean) => void;
};

const stages: MediaStage[] = ['before', 'after', 'detail'];

export const ProjectMediaEditor = ({
	media,
	coverId,
	disabled,
	onChange,
	onBusyChange,
}: ProjectMediaEditorProps) => {
	const inputRef = useRef<HTMLInputElement>(null);
	const [processing, setProcessing] = useState(false);
	const [error, setError] = useState('');
	const [stage, setStage] = useState<MediaStage>('after');
	const locked = disabled || processing;

	const chooseFiles = async (event: ChangeEvent<HTMLInputElement>) => {
		const files = Array.from(event.currentTarget.files ?? []);

		if (inputRef.current) {
			inputRef.current.value = '';
		}

		if (!files.length || locked) {
			return;
		}

		if (media.length + files.length > 30) {
			setError('A project can contain up to 30 media items.');

			return;
		}

		setProcessing(true);
		onBusyChange(true);
		setError('');

		try {
			const additions: ProjectMedia[] = [];

			for (const file of files) {
				const item = await prepareProjectMedia(file);
				additions.push({ ...item, stage });
			}

			const next = [...media, ...additions];
			const nextCover = coverId || additions.find((item) => item.kind === 'video')?.id || additions[0].id;
			onChange(next, nextCover);
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : 'Could not prepare the selected media.');
		} finally {
			setProcessing(false);
			onBusyChange(false);
		}
	};

	const remove = (id: string) => {
		const next = media.filter((item) => item.id !== id);
		const nextCover = coverId === id ? next[0]?.id ?? '' : coverId;
		onChange(next, nextCover);
	};

	return (
		<div className="project-media-editor">
			<div className="media-editor-upload">
				<label>
					Media category
					<select
						value={stage}
						disabled={locked}
						onChange={(event) => setStage(event.target.value as MediaStage)}
					>
						{stages.map((value) => (
							<option key={value} value={value}>{mediaStageLabels[value]}</option>
						))}
					</select>
				</label>
				<label>
					Upload photos or videos
					<input
						ref={inputRef}
						type="file"
						multiple
						accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
						disabled={locked}
						onChange={(event) => void chooseFiles(event)}
					/>
				</label>
				<small className="muted">Images up to 20 MB · MP4/WebM up to 100 MB · 30 items per project</small>
			</div>
			{processing && <p role="status">Preparing media…</p>}
			{error && <p role="alert" className="media-editor-error">{error}</p>}
			<p className="muted">{media.length} / 30 media items. Choose a video as the cover to play it directly in the portfolio.</p>
			<div className="media-editor-list">
				{media.map((item) => (
					<div className="media-editor-item" key={item.id}>
						<MediaPreview
							media={item}
							alt={item.name}
						/>
						<div className="media-editor-item-info">
							<span className="media-editor-name">{item.name}</span>
							<span className="muted">{item.kind === 'video' ? 'Video' : 'Photo'}</span>
							<label>
								Category
								<select
									value={item.stage}
									disabled={locked}
									onChange={(event) => {
										const nextStage = event.target.value as MediaStage;
										onChange(media.map((entry) => entry.id === item.id ? { ...entry, stage: nextStage } : entry), coverId);
									}}
								>
									{stages.map((value) => (
										<option key={value} value={value}>{mediaStageLabels[value]}</option>
									))}
								</select>
							</label>
							<Button
								type="button"
								className={coverId === item.id ? 'primary' : 'outline'}
								disabled={locked || coverId === item.id}
								onClick={() => onChange(media, item.id)}
							>
								{coverId === item.id ? 'Selected cover' : 'Set as cover'}
							</Button>
							<Button
								type="button"
								className="outline"
								disabled={locked}
								onClick={() => remove(item.id)}
							>
								Remove
							</Button>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};
