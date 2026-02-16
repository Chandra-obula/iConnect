import React from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({ value, onChange, onClear, placeholder = 'Search...', className = '' }) {
    return (
        <div className={`relative ${className}`}>
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--color-text-muted)' }} />
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full pl-10 pr-9 py-2.5 text-sm outline-none"
                style={{
                    color: 'var(--color-text-primary)',
                    backgroundColor: 'var(--color-inset)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    transition: 'var(--theme-transition), border-color var(--duration-fast) ease, box-shadow var(--duration-fast) ease',
                }}
                onFocus={(e) => { e.target.style.borderColor = 'var(--color-accent)'; e.target.style.boxShadow = '0 0 0 3px var(--color-ring)'; e.target.style.backgroundColor = 'var(--color-surface)'; }}
                onBlur={(e) => { e.target.style.borderColor = 'var(--color-border)'; e.target.style.boxShadow = 'none'; e.target.style.backgroundColor = 'var(--color-inset)'; }}
            />
            {value && (
                <button onClick={() => { onClear?.(); onChange(''); }} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--color-text-muted)' }}>
                    <X className="w-4 h-4" />
                </button>
            )}
        </div>
    );
}
