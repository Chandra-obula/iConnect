import React from 'react';
import { Loader2 } from 'lucide-react';

export default function Spinner({ size = 'md', className = '' }) {
    const sizeMap = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-8 h-8', xl: 'w-12 h-12' };
    return <Loader2 className={`${sizeMap[size]} animate-spin ${className}`} style={{ color: 'var(--color-accent)' }} />;
}

export function PageLoader() {
    return (
        <div className="flex items-center justify-center h-64">
            <div className="flex flex-col items-center gap-3">
                <Loader2 className="w-8 h-8 animate-spin" style={{ color: 'var(--color-accent)' }} />
                <p className="text-sm font-medium" style={{ color: 'var(--color-text-muted)' }}>Loading...</p>
            </div>
        </div>
    );
}

export function SkeletonLine({ className = '' }) {
    return <div className={`animate-pulse-soft ${className}`} style={{ backgroundColor: 'var(--color-inset)', borderRadius: 'var(--radius-sm)' }} />;
}
