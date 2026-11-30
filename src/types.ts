export type Config = {
	phone: string;
	email?: string;
	instagram: string;
	facebook: string;
	google: string;
};

export type Project = {
	id: string;
	title: string;
	description: string;
	after: string;
	before: string;
	date: string;
};

export type Review = {
	name: string;
	url?: string;
	photo?: string;
	rating: number;
	text: string;
	time: string;
};

export type Reviews = {
	configured: boolean;
	rating?: number;
	count?: number;
	url?: string;
	reviews: Review[];
};

export type InquiryStatus = 'new' | 'contacted' | 'booked' | 'closed';

export type InquiryInput = {
	name: string;
	contact: string;
	vehicle: string;
	address: string;
	service: string;
};

export type Inquiry = InquiryInput & {
	id: string;
	createdAt: string;
	status: InquiryStatus;
};
