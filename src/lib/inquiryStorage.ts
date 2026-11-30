import type { Inquiry, InquiryInput, InquiryStatus } from '../types';

const STORAGE_KEY = 'mirror-mile-inquiries-v1';

export const readInquiries = (): Inquiry[] => {
	if (!import.meta.env.DEV) {
		return [];
	}

	const saved = localStorage.getItem(STORAGE_KEY);

	if (!saved) {
		return [];
	}

	const parsed: unknown = JSON.parse(saved);

	if (!Array.isArray(parsed)) {
		throw new Error('Invalid local inquiry data.');
	}

	return parsed as Inquiry[];
};

const saveInquiries = (inquiries: Inquiry[]): void => {
	if (!import.meta.env.DEV) {
		throw new Error('Local inquiry storage is disabled in production.');
	}

	localStorage.setItem(STORAGE_KEY, JSON.stringify(inquiries));
};

export const addInquiry = (input: InquiryInput): void => {
	const inquiry: Inquiry = {
		...input,
		id: crypto.randomUUID(),
		createdAt: new Date().toISOString(),
		status: 'new',
	};

	saveInquiries([inquiry, ...readInquiries()]);
};

export const updateInquiryStatus = (id: string, status: InquiryStatus): Inquiry[] => {
	const next = readInquiries().map((inquiry) => (
		inquiry.id === id ? { ...inquiry, status } : inquiry
	));

	saveInquiries(next);

	return next;
};

export const deleteInquiry = (id: string): Inquiry[] => {
	const next = readInquiries().filter((inquiry) => inquiry.id !== id);

	saveInquiries(next);

	return next;
};

export const subscribeToInquiries = (listener: () => void): (() => void) => {
	const handleStorage = (event: StorageEvent) => {
		if (event.key === STORAGE_KEY || event.key === null) {
			listener();
		}
	};

	window.addEventListener('storage', handleStorage);

	return () => window.removeEventListener('storage', handleStorage);
};
