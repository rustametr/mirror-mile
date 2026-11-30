import { Outlet } from 'react-router-dom';
import { AdminNavbar } from '../../components/organisms/adminNavbar/AdminNavbar';
import './AdminLayout.css';

type AdminLayoutProps = {
	onLogout: () => void;
};

export const AdminLayout = ({ onLogout }: AdminLayoutProps) => {
	return (
		<main className="admin-layout-shell wrap">
			<AdminNavbar onLogout={onLogout} />
			<aside className="admin-local-notice">
				<strong>Local development mode</strong>
				<p>Use test data only. Projects and inquiries are stored in this browser, not shared with customers or other devices.</p>
			</aside>
			<Outlet />
		</main>
	);
};
