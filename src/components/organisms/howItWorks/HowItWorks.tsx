import { Eyebrow } from '../../general/eyebrow/Eyebrow';
import { FeatureCard } from '../../general/featureCard/FeatureCard';
import './HowItWorks.css';

const features = [
	['At home', 'Detailed in your driveway or garage while you relax.'],
	['At the office', 'Parked car, finished while you work.'],
	['Mobile equipment', 'Professional tools brought to your location.'],
	['Attention to detail', 'Careful cleaning and finishing for your vehicle.'],
];

export const HowItWorks = () => {
	return (
		<section
			className="section"
			id="how-it-works"
		>
			<div className="wrap split">
				<div>
					<Eyebrow>DETAILING ON THE MOVE</Eyebrow>
					<h2>
						Your driveway is
						<br />
						<em>our studio</em>
					</h2>
					<p className="muted lead">
						We bring professional detailing to you — so your car never leaves your sight and you never lose an afternoon.
					</p>
				</div>
				<div className="feature-grid">
					{features.map(([title, description]) => (
						<FeatureCard
							key={title}
							title={title}
							description={description}
						/>
					))}
				</div>
			</div>
		</section>
	);
};
