import type { ComponentPropsWithoutRef } from 'react';
import './FormField.css';

type FormFieldProps = ComponentPropsWithoutRef<'input'> & {
	label: string;
};

export const FormField = ({ label, ...props }: FormFieldProps) => {
	return (
		<label className="field">
			{label}
			<input {...props} />
		</label>
	);
};
