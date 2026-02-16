import React from 'react';

export default function EmptyState({ icon: Icon, title, description, action }) {
    return (
        <div className="text-center py-16 px-4">
            {Icon && (
                <div className="mx-auto w-16 h-16 flex items-center justify-center mb-4" style={{ borderRadius: 'var(--radius-xl)', backgroundColor: 'var(--color-inset)' }}>
                    <Icon className="w-7 h-7" style={{ color: 'var(--color-text-muted)' }} />
                </div>
            )}
            <h3 className="text-base font-semibold" style={{ color: 'var(--color-text-primary)' }}>{title}</h3>
            {description && <p className="mt-2 text-sm max-w-sm mx-auto" style={{ color: 'var(--color-text-muted)' }}>{description}</p>}
            {action && <div className="mt-6">{action}</div>}
        </div>
    );
}
