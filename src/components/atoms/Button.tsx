import type { ComponentPropsWithoutRef } from 'react';
export function Button({ className = '', ...props }: ComponentPropsWithoutRef<'button'>) {
  return <button className={'button gold ' + className} {...props} />;
}
export function ButtonLink({ className = '', ...props }: ComponentPropsWithoutRef<'a'>) {
  return <a className={'button ' + (className || 'gold')} {...props} />;
}
