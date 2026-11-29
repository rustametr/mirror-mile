import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import type { Config } from '../../types';
import { Header } from '../../components/organisms/header/Header';
import { Footer } from '../../components/organisms/footer/Footer';
import './SiteLayout.css';

type SiteLayoutProps = {
	config: Config;
};

export const SiteLayout = ({ config }: SiteLayoutProps) => {
	const [menu, setMenu] = useState(false);
	const location = useLocation();

	useEffect(() => {
		setMenu(false);
	}, [location.key]);

	return (
		<>
			<Header
				config={config}
				menu={menu}
				setMenu={setMenu}
			/>
			<Outlet />
			<Footer />
		</>
	);
};
