import { useState } from 'react';

const SESSION_KEY = 'mirror-mile-admin-demo-v1';

// Development UI only. These values are not credentials for a real account.
const DEMO_USERNAME = 'admin';
const DEMO_PASSWORD = 'mirror-mile-demo';

const getSession = (): boolean => {
	if (!import.meta.env.DEV) {
		return false;
	}

	try {
		return sessionStorage.getItem(SESSION_KEY) === 'true';
	} catch {
		return false;
	}
};

export const useAdminSession = () => {
	const [signedIn, setSignedIn] = useState(getSession);

	const login = (username: string, password: string): boolean => {
		if (
			!import.meta.env.DEV ||
			username.trim() !== DEMO_USERNAME ||
			password !== DEMO_PASSWORD
		) {
			return false;
		}

		try {
			sessionStorage.setItem(SESSION_KEY, 'true');
		} catch {
			// The development session can still work until the page is reloaded.
		}

		setSignedIn(true);

		return true;
	};

	const logout = () => {
		try {
			sessionStorage.removeItem(SESSION_KEY);
		} catch {
			// Clear the in-memory session even when storage is unavailable.
		}

		setSignedIn(false);
	};

	return {
		signedIn,
		login,
		logout,
	};
};
