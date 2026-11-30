import { useEffect, useState } from 'react';
import { Eyebrow } from '../../components/general/eyebrow/Eyebrow';
import { InquiryCard } from '../../components/general/inquiryCard/InquiryCard';
import { deleteInquiry, readInquiries, subscribeToInquiries, updateInquiryStatus } from '../../lib/inquiryStorage';
import type { Inquiry, InquiryStatus } from '../../types';
import './InquiriesPage.css';

type InquiryFilter = 'all' | InquiryStatus;

const filters: { value: InquiryFilter; label: string }[] = [
	{ value: 'all', label: 'All' },
	{ value: 'new', label: 'New' },
	{ value: 'contacted', label: 'Contacted' },
	{ value: 'booked', label: 'Booked' },
	{ value: 'closed', label: 'Closed' },
];

export const InquiriesPage = () => {
	const [inquiries, setInquiries] = useState<Inquiry[]>([]);
	const [filter, setFilter] = useState<InquiryFilter>('all');
	const [search, setSearch] = useState('');
	const [error, setError] = useState('');

	useEffect(() => {
		const refresh = () => {
			try {
				setInquiries(readInquiries());
				setError('');
			} catch {
				setError('Unable to read local inquiries.');
			}
		};

		refresh();

		return subscribeToInquiries(refresh);
	}, []);

	const changeStatus = (id: string, status: InquiryStatus) => {
		try {
			setInquiries(updateInquiryStatus(id, status));
			setError('');
		} catch {
			setError('Unable to update inquiry status.');
		}
	};

	const remove = (id: string) => {
		if (!window.confirm('Permanently delete this local inquiry?')) {
			return;
		}

		try {
			setInquiries(deleteInquiry(id));
			setError('');
		} catch {
			setError('Unable to delete inquiry.');
		}
	};

	const query = search.trim().toLowerCase();
	const visible = inquiries.filter((inquiry) => {
		const matchesStatus = filter === 'all' || inquiry.status === filter;
		const matchesSearch = [
			inquiry.name,
			inquiry.contact,
			inquiry.vehicle,
			inquiry.address,
			inquiry.service,
		].some((value) => value.toLowerCase().includes(query));

		return matchesStatus && matchesSearch;
	});

	return (
		<section className="inquiries-page">
			<Eyebrow>OWNER DASHBOARD</Eyebrow>
			<h1>Detailing <em>inquiries.</em></h1>
			<p className="muted">Review quote requests and track customer follow-ups.</p>
			<div className="inquiries-stats">
				{filters.slice(0, 4).map(({ value, label }) => (
					<div
						className="inquiries-stat"
						key={value}
					>
						<strong className="display blue">
							{value === 'all'
								? inquiries.length
								: inquiries.filter((inquiry) => inquiry.status === value).length}
						</strong>
						<span>{value === 'all' ? 'Total inquiries' : label}</span>
					</div>
				))}
			</div>
			<div className="inquiries-filters">
				<div
					className="inquiries-tabs"
					aria-label="Filter inquiries"
				>
					{filters.map(({ value, label }) => (
						<button
							key={value}
							type="button"
							className={filter === value ? 'active' : ''}
							aria-pressed={filter === value}
							onClick={() => setFilter(value)}
						>
							{label}
						</button>
					))}
				</div>
				<input
					type="search"
					aria-label="Search inquiries"
					placeholder="Search name, vehicle, service..."
					value={search}
					onChange={(event) => setSearch(event.target.value)}
				/>
			</div>
			{error && <p role="alert" className="inquiries-error">{error}</p>}
			<p className="inquiries-count muted">{visible.length} inquiries shown</p>
			{!visible.length ? (
				<div className="inquiries-empty">
					<h3>{inquiries.length ? 'No matching inquiries' : 'No inquiries yet'}</h3>
					<p className="muted">
						{inquiries.length
							? 'Try a different search or status filter.'
							: 'Submit a test quote request on the website to see it here.'}
					</p>
				</div>
			) : (
				<div className="inquiries-grid">
					{visible.map((inquiry) => (
						<InquiryCard
							key={inquiry.id}
							inquiry={inquiry}
							onStatusChange={changeStatus}
							onDelete={remove}
						/>
					))}
				</div>
			)}
		</section>
	);
};
