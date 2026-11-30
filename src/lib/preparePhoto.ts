const MAX_FILE_SIZE = 20 * 1024 * 1024;
const MAX_DIMENSION = 1600;

export const preparePhoto = async (file: File | null): Promise<string> => {
	if (!file || !file.size) {
		return '';
	}

	if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
		throw new Error('Choose a JPEG, PNG or WebP image.');
	}

	if (file.size > MAX_FILE_SIZE) {
		throw new Error('Choose photos smaller than 20 MB.');
	}

	const bitmap = await createImageBitmap(file);

	try {
		const scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height));
		const canvas = document.createElement('canvas');

		canvas.width = Math.max(1, Math.round(bitmap.width * scale));
		canvas.height = Math.max(1, Math.round(bitmap.height * scale));

		const context = canvas.getContext('2d');

		if (!context) {
			throw new Error('Unable to process this photo.');
		}

		context.fillStyle = '#ffffff';
		context.fillRect(0, 0, canvas.width, canvas.height);
		context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

		return canvas.toDataURL('image/jpeg', .86);
	} finally {
		bitmap.close();
	}
};
