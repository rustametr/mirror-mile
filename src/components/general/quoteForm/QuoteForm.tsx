import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FormField } from '../formField/FormField';
import { packages } from '../../../data/packages';
import type { Config, InquiryInput } from '../../../types';
import { addInquiry } from '../../../lib/inquiryStorage';
import './QuoteForm.css';

type QuoteFormProps = {
	config: Config;
};

export const QuoteForm = ({ config }: QuoteFormProps) => {
	const [params] = useSearchParams();
	const [draft, setDraft] = useState('');
	const [status, setStatus] = useState('');
	const [error, setError] = useState('');

	const submit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		const element = event.currentTarget;
		const form = new FormData(element);
		setError('');
		setStatus('');
		setDraft('');

		const input: InquiryInput = {
			name: String(form.get('Name') ?? '').trim(),
			contact: String(form.get('Phone or email') ?? '').trim(),
			vehicle: String(form.get('Vehicle') ?? '').trim(),
			address: String(form.get('Service address or ZIP') ?? '').trim(),
			service: String(form.get('Service') ?? '').trim(),
		};

		if (Object.values(input).some((value) => !value)) {
			setError('Please complete every field.');

			return;
		}

		if (import.meta.env.DEV) {
			try {
				addInquiry(input);
				element.reset();
				setStatus('Test inquiry saved in this browser. It is visible in the local owner dashboard.');
			} catch {
				setError('Unable to save the test inquiry. Please check browser storage.');
			}

			return;
		}

		const fields = [
			'Name',
			'Phone or email',
			'Vehicle',
			'Service address or ZIP',
			'Service',
		];
		const message = [
			'Mirror Mile detailing quote request',
			...fields.map((key) => key + ': ' + String(form.get(key) ?? '')),
		].join('\n');

		setDraft(message);

		if (config.email) {
			window.location.href =
				'mailto:' +
				config.email +
				'?subject=' +
				encodeURIComponent('Detailing quote request') +
				'&body=' +
				encodeURIComponent(message);
			setStatus('Your email app can send this request. Nothing has been sent automatically.');
		} else {
			setStatus('Your quote request is ready. Copy it and send it to us on Instagram.');
		}
	};

	const copyRequest = async () => {
		try {
			await navigator.clipboard.writeText(draft);
			setStatus('Request copied. You can now send it to us.');
		} catch {
			setStatus('Copy the request text below.');
		}
	};

	return (
		<form
			className="quote-form"
			onSubmit={submit}
		>
			{import.meta.env.DEV && (
				<p className="quote-demo-notice">
					Local test mode — use sample information only. Requests are saved on this device, not sent to the business.
				</p>
			)}
			<FormField
				label="Name"
				name="Name"
				maxLength={120}
				autoComplete="name"
				required
			/>
			<FormField
				label="Phone or email"
				name="Phone or email"
				maxLength={150}
				required
			/>
			<FormField
				label="Vehicle (year, make, model)"
				name="Vehicle"
				maxLength={150}
				required
			/>
			<FormField
				label="Service address or ZIP"
				name="Service address or ZIP"
				maxLength={200}
				required
			/>
			<label className="field">
				Service
				<select
					name="Service"
					defaultValue={
						packages.some((p) => p.name === params.get('service'))
							? params.get('service')!
							: packages[0].name
					}
				>
					{packages.map((p) => (
						<option key={p.name}>{p.name}</option>
					))}
				</select>
			</label>
			<button
				className="button primary"
				type="submit"
			>
				Request a quote
			</button>
			{error && (
				<p
					className="quote-form-error"
					role="alert"
				>
					{error}
				</p>
			)}
			{status && (
				<p role="status">{status}</p>
			)}
			{draft && (
				<>
					<button
						className="button outline"
						type="button"
						onClick={copyRequest}
					>
						Copy request
					</button>
					<textarea
						readOnly
						value={draft}
						aria-label="Quote request"
					/>
					<a
						href={config.instagram}
						target="_blank"
						rel="noreferrer"
					>
						Open Instagram ↗
					</a>
				</>
			)}
		</form>
	);
};
