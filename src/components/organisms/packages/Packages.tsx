import { Eyebrow } from '../../general/eyebrow/Eyebrow';
import { ServiceCard } from '../../general/serviceCard/ServiceCard';
import { packages } from '../../../data/packages';
import './Packages.css';

export const Packages = () => {
	return (
		<section
			id="packages"
			className="section tinted"
		>
			<div className="wrap">
				<Eyebrow>PACKAGES</Eyebrow>
				<h2>Pick your finish</h2>
				<div className="package-grid">
					{packages.map((item) => (
						<ServiceCard
							key={item.name}
							item={item}
						/>
					))}
				</div>
			</div>
		</section>
	);
};
