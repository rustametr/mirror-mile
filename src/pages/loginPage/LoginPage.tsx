import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/general/button/Button';
import { Eyebrow } from '../../components/general/eyebrow/Eyebrow';
import { FormField } from '../../components/general/formField/FormField';
import './LoginPage.css';

type LoginPageProps = {
	onLogin: (username: string, password: string) => boolean;
};

export const LoginPage = ({ onLogin }: LoginPageProps) => {
	const [error, setError] = useState('');

	const submit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const data = new FormData(event.currentTarget);

		const success = onLogin(
			String(data.get('username') ?? ''),
			String(data.get('password') ?? ''),
		);

		setError(success ? '' : 'Incorrect demo username or password.');
	};

	return (
		<main className="login-page">
			<div className="login-card">
				<div className="login-brand">
					<img
						src="/images/logo.webp"
						alt=""
					/>
					<span className="display">
						MIRROR<span className="blue">MILE</span>
					</span>
				</div>
				<Eyebrow>STUDIO ACCESS</Eyebrow>
				<h1>Owner <em>login.</em></h1>
				{import.meta.env.DEV ? (
					<>
						<p className="muted">Sign in to manage your portfolio.</p>
						<form
							className="login-form"
							onSubmit={submit}
						>
							<FormField
								label="Username"
								name="username"
								autoComplete="username"
								required
							/>
							<FormField
								label="Password"
								name="password"
								type="password"
								autoComplete="current-password"
								required
							/>
							{error && (
								<p
									className="login-error"
									role="alert"
								>
									{error}
								</p>
							)}
							<Button type="submit">Sign in</Button>
						</form>
						<p className="login-notice">
							Development preview only. This is not secure authentication.
							Do not enter a real password.
						</p>
					</>
				) : (
					<p className="login-notice">
						Owner access is disabled in production until secure authentication is connected.
					</p>
				)}
				<Link
					className="login-back"
					to="/"
				>
					← Return to website
				</Link>
			</div>
		</main>
	);
};
