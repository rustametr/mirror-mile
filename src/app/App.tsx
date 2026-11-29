import { useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { SiteLayout } from '../templates/siteLayout/SiteLayout';
import { HomePage } from '../pages/homePage/HomePage';
import { AdminPage } from '../pages/adminPage/AdminPage';
import { Services } from '../components/organisms/services/Services';
import { Packages } from '../components/organisms/packages/Packages';
import { Gallery } from '../components/organisms/gallery/Gallery';
import { ReviewsSection } from '../components/organisms/reviewsSection/ReviewsSection';
import { Contact } from '../components/organisms/contact/Contact';
import { config } from '../data/config';
import { useProjects } from '../hooks/useProjects';
import './App.css';

export const App = () => {
	const { projects, add, remove } = useProjects();
	const { pathname, hash } = useLocation();

	useEffect(() => {
		const frame = requestAnimationFrame(() => {
			if (hash) {
				document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
			} else {
				window.scrollTo(0, 0);
			}
		});

		return () => cancelAnimationFrame(frame);
	}, [pathname, hash]);

	return (
		<Routes>
			<Route element={<SiteLayout config={config} />}>
				<Route
					index
					element={
						<HomePage
							config={config}
							projects={projects}
							reviews={null}
							galleryError={false}
							reviewError={false}
						/>
					}
				/>
				<Route
					path="services"
					element={
						<main>
							<Services config={config} />
						</main>
					}
				/>
				<Route
					path="packages"
					element={
						<main>
							<Packages />
						</main>
					}
				/>
				<Route
					path="gallery"
					element={
						<main>
							<Gallery
								config={config}
								projects={projects}
								galleryError={false}
							/>
						</main>
					}
				/>
				<Route
					path="reviews"
					element={
						<main>
							<ReviewsSection
								config={config}
								reviews={null}
								reviewError={false}
							/>
						</main>
					}
				/>
				<Route
					path="contact"
					element={
						<main>
							<Contact config={config} />
						</main>
					}
				/>
				<Route
					path="admin"
					element={
						<AdminPage
							projects={projects}
							add={add}
							remove={remove}
						/>
					}
				/>
				<Route
					path="*"
					element={
						<main className="wrap section">
							<h1>Page not found</h1>
							<Link to="/">Return home</Link>
						</main>
					}
				/>
			</Route>
		</Routes>
	);
};
