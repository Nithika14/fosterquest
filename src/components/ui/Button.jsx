import React from 'react';
import clsx from 'clsx';

const base =
  'inline-flex items-center justify-center rounded-2xl px-4 py-2.5 text-sm font-semibold transition shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foster-teal focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:opacity-60 disabled:cursor-not-allowed';

const variants = {
  primary:
    'bg-gradient-to-r from-foster-pink via-foster-purple to-foster-teal text-slate-950 hover:brightness-110',
  secondary:
    'bg-slate-800/80 text-slate-50 hover:bg-slate-700/90 border border-slate-700/80',
  ghost: 'bg-transparent text-slate-100 hover:bg-slate-800/70',
  outline:
    'bg-transparent border border-foster-teal/60 text-foster-teal hover:bg-foster-teal/10'
};

export const Button = ({ children, variant = 'primary', className, ...props }) => {
  return (
    <button className={clsx(base, variants[variant], className)} {...props}>
      {children}
    </button>
  );
};

