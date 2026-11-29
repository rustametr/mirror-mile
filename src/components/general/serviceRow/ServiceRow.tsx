import './ServiceRow.css';

type ServiceRowProps = {
	number: string;
	title: string;
	description: string;
};

export const ServiceRow = ({
	number,
	title,
	description,
}: ServiceRowProps) => {
	return (
		<article className="service-row">
			<strong className="blue display">{number}</strong>
			<div>
				<h3>{title}</h3>
				<p>{description}</p>
			</div>
		</article>
	);
};
