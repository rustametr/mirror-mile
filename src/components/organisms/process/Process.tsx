import { Eyebrow } from '../../general/eyebrow/Eyebrow';
import './Process.css';

const steps = [
	['Book', 'Pick a time and tell us where the car is.'],
	['Inspect', 'Walk around the vehicle and discuss your needs.'],
	['Clean', 'Remove dirt and buildup from the selected areas.'],
	['Perfect', 'Detail the surfaces with care.'],
	['Protect', 'Apply the finishing products included in your package.'],
];

export const Process = () => {
	return (
		<section
			className="section"
			id="process"
		>
			<div className="wrap">
				<Eyebrow>PROCESS</Eyebrow>
				<h2>Five steps to flawless</h2>
				<div className="process-grid">
					{steps.map(([title, description], i) => (
						<article key={title}>
							<span className="muted">Step {i + 1}</span>
							<h3 className="display">{title}</h3>
							<p>{description}</p>
						</article>
					))}
				</div>
			</div>
		</section>
	);
};
