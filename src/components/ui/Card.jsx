import React from 'react';
import clsx from 'clsx';

export const Card = ({ children, className }) => (
  <div
    className={clsx(
      'rounded-3xl bg-slate-900/80 border border-slate-800/80 shadow-soft backdrop-blur-xl p-5 md:p-6',
      className
    )}
  >
    {children}
  </div>
);

