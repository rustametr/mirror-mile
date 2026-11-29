import { Link } from 'react-router-dom';
import './ServiceCard.css';

export type Package = {
	name: string;
	price: string;
	featured?: boolean;
	features: string[];
};

type ServiceCardProps = {
	item: Package;
};

export const ServiceCard = ({ item }: ServiceCardProps) => {
	return (
		<article className={'package-card' + (item.featured ? ' featured' : '')}>
			{item.featured && (
				<span className="popular">FEATURED PACKAGE</span>
			)}
			<h3>{item.name}</h3>
			<strong className="price">{item.price || 'Get a quote'}</strong>
			<span className="muted">Based on your vehicle</span>
			<ul>
				{item.features.map((feature) => (
					<li key={feature}>{feature}</li>
				))}
			</ul>
			<Link
				className={'button ' + (item.featured ? 'primary' : 'outline')}
				to={'/contact?service=' + encodeURIComponent(item.name)}
			>
				Choose {item.name}
			</Link>
		</article>
	);
};
