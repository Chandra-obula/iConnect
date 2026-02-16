import React from 'react';
import { Loader2 } from 'lucide-react';

const base = `inline-flex items-center justify-center font-medium cursor-pointer
  transition-all active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed
  focus-visible:outline-2 focus-visible:outline-offset-2`;

const variants = {
    primary: `text-[var(--color-text-inverse)]`,
    outline: `border text-[var(--color-text-primary)]`,
    ghost: `text-[var(--color-text-secondary)]`,
    danger: `text-white`,
    success: `text-white`,
    secondary: `text-[var(--color-accent)]`,
};

const sizes = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2 text-sm gap-2',
    lg: 'px-5 py-2.5 text-sm gap-2',
};

export default function Button({
    children, variant = 'primary', size = 'md',
    loading = false, disabled = false, className = '', ...props
}) {
    return (
        <button
            disabled={disabled || loading}
            className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
            style={{
                borderRadius: 'var(--radius-md)',
                transitionDuration: 'var(--duration-normal)',
                transitionTimingFunction: 'var(--ease-out)',
                ...(variant === 'primary' && {
                    backgroundColor: 'var(--color-accent)',
                    boxShadow: 'var(--shadow-accent)',
                }),
                ...(variant === 'outline' && {
                    borderColor: 'var(--color-border-strong)',
                    backgroundColor: 'transparent',
                }),
                ...(variant === 'ghost' && {
                    backgroundColor: 'transparent',
                }),
                ...(variant === 'danger' && {
                    backgroundColor: 'var(--color-danger)',
                }),
                ...(variant === 'success' && {
                    backgroundColor: 'var(--color-success)',
                }),
                ...(variant === 'secondary' && {
                    backgroundColor: 'var(--color-accent-subtle)',
                }),
            }}
            onMouseEnter={(e) => {
                if (variant === 'primary') e.currentTarget.style.backgroundColor = 'var(--color-accent-hover)';
                if (variant === 'outline') e.currentTarget.style.backgroundColor = 'var(--color-sidebar-hover)';
                if (variant === 'ghost') e.currentTarget.style.backgroundColor = 'var(--color-sidebar-hover)';
            }}
            onMouseLeave={(e) => {
                if (variant === 'primary') e.currentTarget.style.backgroundColor = 'var(--color-accent)';
                if (variant === 'outline') e.currentTarget.style.backgroundColor = 'transparent';
                if (variant === 'ghost') e.currentTarget.style.backgroundColor = 'transparent';
            }}
            {...props}
        >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {children}
        </button>
    );
}
