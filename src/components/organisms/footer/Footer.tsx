import { Link } from 'react-router-dom';
import { config } from '../../../data/config';
import './Footer.css';

export const Footer = () => {
	return (
		<footer className="wrap">
			<Link
				className="display"
				to="/"
			>
				MIRROR<span className="blue">MILE</span> AUTO DETAILING
			</Link>
			<div className="footer-links">
				<a
					href={config.instagram}
					target="_blank"
					rel="noreferrer"
				>
					Instagram
				</a>
				{config.facebook && (
					<a href={config.facebook}>Facebook</a>
				)}
				{config.google && (
					<a href={config.google}>Google</a>
				)}
				<Link to="/gallery">Our work</Link>
				<Link to="/reviews">Reviews</Link>
			</div>
			<span>© {new Date().getFullYear()} Mirror Mile Auto Detailing</span>
		</footer>
	);
};
