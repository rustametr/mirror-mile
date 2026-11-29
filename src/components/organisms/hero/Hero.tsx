import { Link } from 'react-router-dom';
import type { Config } from '../../../types';
import { Eyebrow } from '../../general/eyebrow/Eyebrow';
import './Hero.css';

type HeroProps = {
	config: Config;
};

export const Hero = ({ config }: HeroProps) => {
	return (
		<section className="hero">
			<div className="hero-art" />
			<div className="wrap hero-content">
				<Eyebrow>MOBILE AUTO DETAILING</Eyebrow>
				<h1>
					Showroom shine.
					<br />
					We come <em>to you.</em>
				</h1>
				<p>
					Professional detailing at your driveway, office or garage — you just hand us the keys.
				</p>
				<div className="actions">
					<Link
						className="button primary"
						to="/#contact"
					>
						Book your detail
					</Link>
					<Link
						className="button outline"
						to="/#packages"
					>
						View packages
					</Link>
					{config.phone && (
						<a
							className="button outline"
							href={'tel:' + config.phone.replace(/[^+\d]/g, '')}
						>
							Call us
						</a>
					)}
				</div>
				<div className="stats">
					<div>
						<strong>0 min</strong>
						<span>Your drive time</span>
					</div>
					<div>
						<strong>Mobile</strong>
						<span>At your location</span>
					</div>
					<div>
						<strong>By appt.</strong>
						<span>Personalized care</span>
					</div>
				</div>
			</div>
		</section>
	);
};
