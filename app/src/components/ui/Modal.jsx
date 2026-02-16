import React, { useEffect } from 'react';
import { X } from 'lucide-react';

const sizeClasses = { sm: 'max-w-sm', md: 'max-w-md', lg: 'max-w-lg', xl: 'max-w-xl', '2xl': 'max-w-2xl', '4xl': 'max-w-4xl' };

export default function Modal({ isOpen, onClose, title, size = 'md', children }) {
    useEffect(() => {
        if (isOpen) document.body.style.overflow = 'hidden';
        else document.body.style.overflow = '';
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    useEffect(() => {
        const h = (e) => { if (e.key === 'Escape') onClose?.(); };
        if (isOpen) window.addEventListener('keydown', h);
        return () => window.removeEventListener('keydown', h);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 animate-fade-in" style={{ backgroundColor: 'var(--color-overlay)', backdropFilter: 'blur(8px)' }} onClick={onClose} />
            <div
                className={`relative w-full ${sizeClasses[size]} max-h-[90vh] flex flex-col animate-zoom-in`}
                style={{ backgroundColor: 'var(--color-elevated)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-xl)', border: '1px solid var(--color-border)' }}
                role="dialog" aria-modal="true"
            >
                <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <h2 className="text-base font-semibold" style={{ color: 'var(--color-text-primary)' }}>{title}</h2>
                    <button onClick={onClose} className="p-1.5 transition-colors" style={{ borderRadius: 'var(--radius-sm)', color: 'var(--color-text-muted)' }}
                        onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--color-sidebar-hover)'}
                        onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <div className="px-6 py-5 overflow-y-auto flex-1">{children}</div>
            </div>
        </div>
    );
}
