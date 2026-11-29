import type { Config } from '../../../types';
import { QuoteForm } from '../../general/quoteForm/QuoteForm';
import './Contact.css';

type ContactProps = {
	config: Config;
};

export const Contact = ({ config }: ContactProps) => {
	return (
		<section
			className="section tinted"
			id="contact"
		>
			<div className="wrap split contact-layout">
				<div>
					<h2>
						Ready to
						<br />
						<em>shine?</em>
					</h2>
					<p className="lead muted">
						Tell us about your car and where it's parked — we'll get back to you with a quote and availability.
					</p>
					<div className="contact-info">
						{config.phone && (
							<a href={'tel:' + config.phone.replace(/[^+\d]/g, '')}>
								{config.phone}
							</a>
						)}
						{config.email && (
							<a href={'mailto:' + config.email}>
								{config.email}
							</a>
						)}
						<span className="muted">By appointment</span>
					</div>
					<div className="social">
						<a
							href={config.instagram}
							target="_blank"
							rel="noreferrer"
						>
							Instagram ↗
						</a>
						{config.facebook && (
							<a
								href={config.facebook}
								target="_blank"
								rel="noreferrer"
							>
								Facebook ↗
							</a>
						)}
						{config.google && (
							<a
								href={config.google}
								target="_blank"
								rel="noreferrer"
							>
								Google ↗
							</a>
						)}
					</div>
				</div>
				<QuoteForm config={config} />
			</div>
		</section>
	);
};
