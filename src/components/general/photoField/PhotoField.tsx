import { useEffect, useState } from 'react';
import './PhotoField.css';

type PhotoFieldProps = {
	name: string;
	label: string;
	required?: boolean;
	disabled?: boolean;
};

export const PhotoField = ({
	name,
	label,
	required = false,
	disabled = false,
}: PhotoFieldProps) => {
	const [file, setFile] = useState<File | null>(null);
	const [preview, setPreview] = useState('');

	useEffect(() => {
		if (!file) {
			setPreview('');

			return;
		}

		const url = URL.createObjectURL(file);
		setPreview(url);

		return () => URL.revokeObjectURL(url);
	}, [file]);

	return (
		<label className="photo-field">
			<span className="photo-field-label">
				{label}
				<small>{required ? 'Required' : 'Optional'}</small>
			</span>
			<div className="photo-field-preview">
				{preview ? (
					<img src={preview} alt={label + ' preview'} />
				) : (
					<div className="photo-field-empty">
						<svg
							viewBox="0 0 24 24"
							fill="none"
							aria-hidden="true"
						>
							<rect x="3" y="3" width="18" height="18" rx="2" />
							<circle cx="9" cy="9" r="2" />
							<path d="M3 17L10 12L14 16L17 13L21 17" />
						</svg>
						<span>Choose a photo</span>
					</div>
				)}
			</div>
			<input
				type="file"
				name={name}
				accept="image/jpeg,image/png,image/webp"
				required={required}
				disabled={disabled}
				onChange={(event) => setFile(event.target.files?.[0] ?? null)}
			/>
			<small className="muted">JPEG, PNG or WebP · up to 20 MB</small>
		</label>
	);
};
