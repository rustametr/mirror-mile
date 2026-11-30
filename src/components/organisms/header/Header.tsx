import { Link } from 'react-router-dom';
import type { Config } from '../../../types';
import { InstagramLink } from '../../general/instagramLink/InstagramLink';
import './Header.css';

type HeaderProps = {
	config: Config;
	menu: boolean;
	setMenu: (value: boolean) => void;
};

export const Header = ({ config, menu, setMenu }: HeaderProps) => {
	return (
		<header className="header">
			<div className="wrap header-inner">
				<Link
					className="brand"
					to="/"
				>
					<img
						src="/images/logo.webp"
						alt="Mirror Mile logo"
					/>
					<span>
						MIRROR<span className="blue">MILE</span>
					</span>
				</Link>
				<button
					className="menu"
					onClick={() => setMenu(!menu)}
					aria-expanded={menu}
				>
					Menu
				</button>
				<nav className={menu ? 'open' : ''}>
					<Link to="/#how-it-works">How it works</Link>
					<Link to="/#services">Services</Link>
					<Link to="/#packages">Packages</Link>
					<Link to="/#process">Process</Link>
					<Link to="/gallery">Our work</Link>
					<Link to="/#contact">Contact</Link>
					{config.phone && (
						<a href={'tel:' + config.phone.replace(/[^+\d]/g, '')}>
							Call us
						</a>
					)}
				</nav>
				<div className="header-actions">
					<InstagramLink href={config.instagram} />
					<Link
						className="button primary header-book"
						to="/#contact"
					>
						Book now
					</Link>
				</div>
			</div>
		</header>
	);
};
