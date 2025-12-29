import React from 'react';
import { ThemeConfig } from '../types';
import clsx from 'clsx';

interface ThemeProps {
  theme: ThemeConfig;
  className?: string;
  children?: React.ReactNode;
}

export const ButtonPrimary: React.FC<ThemeProps & React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ theme, className, children, ...props }) => (
  <button
    className={clsx(
      'px-4 py-2 font-medium flex items-center justify-center gap-2 cursor-pointer',
      theme.styles.rounded,
      theme.styles.buttonPrimary,
      className
    )}
    {...props}
  >
    {children}
  </button>
);

export const ButtonSecondary: React.FC<ThemeProps & React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ theme, className, children, ...props }) => (
  <button
    className={clsx(
      'px-4 py-2 font-medium flex items-center justify-center gap-2 cursor-pointer',
      theme.styles.rounded,
      theme.styles.buttonSecondary,
      className
    )}
    {...props}
  >
    {children}
  </button>
);

export const Card: React.FC<ThemeProps> = ({ theme, className, children }) => (
  <div
    className={clsx(
      'p-6',
      theme.styles.bgCard,
      theme.styles.border,
      theme.styles.rounded,
      theme.styles.shadow,
      className
    )}
  >
    {children}
  </div>
);

export const Input: React.FC<ThemeProps & React.InputHTMLAttributes<HTMLInputElement>> = ({ theme, className, ...props }) => (
  <input
    className={clsx(
      'w-full px-4 py-2 transition-all',
      theme.styles.rounded,
      theme.styles.input,
      className
    )}
    {...props}
  />
);

export const Badge: React.FC<ThemeProps> = ({ theme, className, children }) => (
  <span
    className={clsx(
      'inline-flex items-center px-2.5 py-0.5 text-xs font-medium',
      theme.styles.rounded,
      theme.styles.badge,
      className
    )}
  >
    {children}
  </span>
);
