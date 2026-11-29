import type { ComponentPropsWithoutRef } from 'react';
import './Button.css';

type ButtonProps = ComponentPropsWithoutRef<'button'>;
type ButtonLinkProps = ComponentPropsWithoutRef<'a'>;

export const Button = ({ className = '', ...props }: ButtonProps) => {
	return (
		<button
			className={'button ' + (className || 'primary')}
			{...props}
		/>
	);
};

export const ButtonLink = ({ className = '', ...props }: ButtonLinkProps) => {
	return (
		<a
			className={'button ' + (className || 'primary')}
			{...props}
		/>
	);
};
