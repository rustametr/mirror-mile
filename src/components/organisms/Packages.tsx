import { Eyebrow } from '../atoms/Eyebrow';
import { ServiceCard } from '../molecules/ServiceCard';
import { packages } from '../../data/packages';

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
