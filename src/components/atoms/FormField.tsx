import type { ComponentPropsWithoutRef } from 'react';
export function FormField({label,...props}:ComponentPropsWithoutRef<'input'>&{label:string}) {
 return <label className="field">{label}<input {...props}/></label>;
}