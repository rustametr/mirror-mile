import { Link, NavLink } from 'react-router-dom';
import { Button } from '../../general/button/Button';
import './AdminNavbar.css';

type AdminNavbarProps = {
	onLogout: () => void;
};

export const AdminNavbar = ({ onLogout }: AdminNavbarProps) => {
	return (
		<header className="owner-navbar">
			<div className="owner-navbar-top">
				<Link
					className="owner-navbar-brand display"
					to="/"
				>
					MIRROR<span className="blue">MILE</span>
				</Link>
				<div className="owner-navbar-actions">
					<Link
						className="button outline"
						to="/"
					>
						View website ↗
					</Link>
					<Button
						type="button"
						className="outline"
						onClick={onLogout}
					>
						Sign out
					</Button>
				</div>
			</div>
			<nav
				className="owner-navbar-tabs"
				aria-label="Owner dashboard navigation"
			>
				<NavLink
					to="/admin"
					end
				>
					Portfolio
				</NavLink>
				<NavLink to="/admin/inquiries">
					Inquiries
				</NavLink>
			</nav>
		</header>
	);
};
