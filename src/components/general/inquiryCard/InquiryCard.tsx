import type { Inquiry, InquiryStatus } from '../../../types';
import { Button } from '../button/Button';
import './InquiryCard.css';

type InquiryCardProps = {
	inquiry: Inquiry;
	onStatusChange: (id: string, status: InquiryStatus) => void;
	onDelete: (id: string) => void;
};

export const InquiryCard = ({ inquiry, onStatusChange, onDelete }: InquiryCardProps) => {
	const { id, name, contact, vehicle, address, service, createdAt, status } = inquiry;

	return (
		<article className="inquiry-card">
			<div className="inquiry-card-heading">
				<div>
					<span className={'inquiry-status inquiry-status-' + status}>{status}</span>
					<h3>{name}</h3>
					<time
						className="muted"
						dateTime={createdAt}
					>
						{new Date(createdAt).toLocaleString()}
					</time>
				</div>
				<span className="inquiry-service">{service}</span>
			</div>
			<dl className="inquiry-details">
				<div>
					<dt>Phone or email</dt>
					<dd>{contact}</dd>
				</div>
				<div>
					<dt>Vehicle</dt>
					<dd>{vehicle}</dd>
				</div>
				<div>
					<dt>Service address or ZIP</dt>
					<dd>{address}</dd>
				</div>
			</dl>
			<div className="inquiry-card-actions">
				<label>
					Status
					<select
						value={status}
						onChange={(event) => onStatusChange(id, event.target.value as InquiryStatus)}
					>
						<option value="new">New</option>
						<option value="contacted">Contacted</option>
						<option value="booked">Booked</option>
						<option value="closed">Closed</option>
					</select>
				</label>
				<Button
					type="button"
					className="outline"
					onClick={() => onDelete(id)}
				>
					Delete inquiry
				</Button>
			</div>
		</article>
	);
};
