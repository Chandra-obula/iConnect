import React from 'react';

const tokenMap = {
    default: { bg: 'var(--color-inset)', text: 'var(--color-text-secondary)' },
    success: { bg: 'var(--color-success-subtle)', text: 'var(--color-success)' },
    warning: { bg: 'var(--color-warning-subtle)', text: 'var(--color-warning)' },
    danger: { bg: 'var(--color-danger-subtle)', text: 'var(--color-danger)' },
    info: { bg: 'var(--color-accent-subtle)', text: 'var(--color-accent)' },
    purple: { bg: 'color-mix(in srgb, var(--color-lavender) 12%, transparent)', text: 'var(--color-lavender)' },
    primary: { bg: 'var(--color-accent-subtle)', text: 'var(--color-accent)' },
    mint: { bg: 'color-mix(in srgb, var(--color-mint) 12%, transparent)', text: 'var(--color-mint)' },
    coral: { bg: 'color-mix(in srgb, var(--color-coral) 12%, transparent)', text: 'var(--color-coral)' },
};

export default function Badge({ children, variant = 'default', dot = false, className = '' }) {
    const t = tokenMap[variant] || tokenMap.default;
    return (
        <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-[3px] text-[11px] font-semibold tracking-wide uppercase ${className}`}
            style={{ backgroundColor: t.bg, color: t.text, borderRadius: 'var(--radius-full)' }}
        >
            {dot && <span className="w-[5px] h-[5px] rounded-full" style={{ backgroundColor: t.text }} />}
            {children}
        </span>
    );
}
