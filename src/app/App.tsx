import { useEffect } from 'react';
import { Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { SiteLayout } from '../templates/siteLayout/SiteLayout';
import { HomePage } from '../pages/homePage/HomePage';
import { AdminPage } from '../pages/adminPage/AdminPage';
import { InquiriesPage } from '../pages/inquiriesPage/InquiriesPage';
import { AdminLayout } from '../templates/adminLayout/AdminLayout';
import { LoginPage } from '../pages/loginPage/LoginPage';
import { useAdminSession } from '../hooks/useAdminSession';
import { Services } from '../components/organisms/services/Services';
import { Packages } from '../components/organisms/packages/Packages';
import { ProjectPage } from '../pages/projectPage/ProjectPage';
import { ReviewsSection } from '../components/organisms/reviewsSection/ReviewsSection';
import { Contact } from '../components/organisms/contact/Contact';
import { config } from '../data/config';
import { googleReviews } from '../data/googleReviews';
import { useProjects } from '../hooks/useProjects';
import './App.css';

export const App = () => {
	const { projects, add, update, remove, loading, storageError } = useProjects();
	const { signedIn, login, logout } = useAdminSession();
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
							reviews={googleReviews}
							galleryError={Boolean(storageError)}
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
					element={<Navigate to="/#work" replace />}
				/>
				<Route
					path="projects/:projectId"
					element={
						<ProjectPage
							projects={projects}
							loading={loading}
							storageError={storageError}
						/>
					}
				/>
				<Route
					path="reviews"
					element={
						<main>
							<ReviewsSection
								config={config}
								reviews={googleReviews}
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
					path="*"
					element={
						<main className="wrap section">
							<h1>Page not found</h1>
							<Link to="/">Return home</Link>
						</main>
					}
				/>
			</Route>
			<Route
				path="login"
				element={
					signedIn ? (
						<Navigate to="/admin" replace />
					) : (
						<LoginPage onLogin={login} />
					)
				}
			/>
			<Route
				path="admin"
				element={
					signedIn ? (
						<AdminLayout onLogout={logout} />
					) : (
						<Navigate to="/login" replace />
					)
				}
			>
				<Route
					index
					element={
						<AdminPage
							projects={projects}
							add={add}
							update={update}
							remove={remove}
							loading={loading}
							storageError={storageError}
						/>
					}
				/>
				<Route
					path="inquiries"
					element={<InquiriesPage />}
				/>
			</Route>
		</Routes>
	);
};
