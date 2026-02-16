import React from 'react';

export default function Tabs({ tabs, active, onChange, className = '' }) {
    return (
        <div className={`flex gap-0.5 overflow-x-auto pb-px ${className}`} style={{ borderBottom: '1px solid var(--color-border)' }}>
            {tabs.map(tab => (
                <button
                    key={tab.key}
                    onClick={() => onChange(tab.key)}
                    className="relative px-4 py-2.5 text-[13px] font-medium whitespace-nowrap transition-colors"
                    style={{
                        color: active === tab.key ? 'var(--color-accent)' : 'var(--color-text-muted)',
                        borderBottom: active === tab.key ? '2px solid var(--color-accent)' : '2px solid transparent',
                        marginBottom: '-1px',
                    }}
                    onMouseEnter={(e) => { if (active !== tab.key) e.currentTarget.style.color = 'var(--color-text-secondary)'; }}
                    onMouseLeave={(e) => { if (active !== tab.key) e.currentTarget.style.color = 'var(--color-text-muted)'; }}
                >
                    {tab.icon && <tab.icon className="w-4 h-4 mr-2 inline-block align-[-3px]" />}
                    {tab.label}
                    {tab.count !== undefined && (
                        <span className="ml-2 text-[11px] font-semibold px-1.5 py-0.5" style={{ borderRadius: 'var(--radius-full)', backgroundColor: active === tab.key ? 'var(--color-accent-subtle)' : 'var(--color-inset)', color: active === tab.key ? 'var(--color-accent)' : 'var(--color-text-muted)' }}>
                            {tab.count}
                        </span>
                    )}
                </button>
            ))}
        </div>
    );
}

export function PillTabs({ tabs, active, onChange, className = '' }) {
    return (
        <div className={`flex gap-1 overflow-x-auto ${className}`}>
            {tabs.map(tab => (
                <button
                    key={tab.key}
                    onClick={() => onChange(tab.key)}
                    className="px-3.5 py-[7px] text-[13px] font-medium whitespace-nowrap transition-all"
                    style={{
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: active === tab.key ? 'var(--color-accent-subtle)' : 'transparent',
                        color: active === tab.key ? 'var(--color-accent)' : 'var(--color-text-muted)',
                    }}
                    onMouseEnter={(e) => { if (active !== tab.key) e.currentTarget.style.backgroundColor = 'var(--color-sidebar-hover)'; }}
                    onMouseLeave={(e) => { if (active !== tab.key) e.currentTarget.style.backgroundColor = 'transparent'; }}
                >
                    {tab.label}
                    {tab.count !== undefined && <span className="ml-1.5 opacity-60">({tab.count})</span>}
                </button>
            ))}
        </div>
    );
}
