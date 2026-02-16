import React from 'react';

export default function Card({ children, title, subtitle, actions, className = '', noPadding = false, hoverable = false }) {
    return (
        <div
            className={`overflow-hidden ${hoverable ? 'cursor-pointer' : ''} ${className}`}
            style={{
                backgroundColor: 'var(--color-surface)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid var(--color-border)',
                transition: 'var(--theme-transition), box-shadow var(--duration-normal) var(--ease-out), transform var(--duration-normal) var(--ease-out)',
            }}
            onMouseEnter={(e) => {
                if (hoverable) {
                    e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)';
                    e.currentTarget.style.transform = 'translateY(-1px)';
                }
            }}
            onMouseLeave={(e) => {
                if (hoverable) {
                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                    e.currentTarget.style.transform = 'translateY(0)';
                }
            }}
        >
            {(title || actions) && (
                <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <div>
                        {title && <h3 className="text-[15px] font-semibold" style={{ color: 'var(--color-text-primary)' }}>{title}</h3>}
                        {subtitle && <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>{subtitle}</p>}
                    </div>
                    {actions && <div className="flex items-center gap-2">{actions}</div>}
                </div>
            )}
            <div className={noPadding ? '' : 'p-6'}>{children}</div>
        </div>
    );
}

export function StatCard({ title, value, change, icon: Icon, accentColor }) {
    const accent = accentColor || 'var(--color-accent)';
    const isPositive = typeof change === 'string' ? change.startsWith('+') : (typeof change === 'number' && change >= 0);
    return (
        <div
            className="p-5 group cursor-default"
            style={{
                backgroundColor: 'var(--color-surface)',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid var(--color-border)',
                transition: 'var(--theme-transition), box-shadow var(--duration-normal) var(--ease-out), transform var(--duration-normal) var(--ease-out)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; e.currentTarget.style.transform = 'translateY(0)'; }}
        >
            <div className="flex items-start justify-between">
                <div className="space-y-1.5">
                    <p className="text-[13px] font-medium" style={{ color: 'var(--color-text-muted)' }}>{title}</p>
                    <p className="text-2xl font-bold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>{value}</p>
                    {change !== undefined && (
                        <p className="text-xs font-semibold" style={{ color: isPositive ? 'var(--color-success)' : 'var(--color-danger)' }}>
                            {typeof change === 'number' ? (change >= 0 ? `+${change}%` : `${change}%`) : change}
                        </p>
                    )}
                </div>
                {Icon && (
                    <div className="p-2.5" style={{ borderRadius: 'var(--radius-md)', backgroundColor: `color-mix(in srgb, ${accent} 10%, transparent)` }}>
                        <Icon className="w-5 h-5" style={{ color: accent }} />
                    </div>
                )}
            </div>
        </div>
    );
}
