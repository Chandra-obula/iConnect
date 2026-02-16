import React from 'react';

const palette = [
    ['#4f6ef7', '#edf0ff'], ['#a78bfa', '#f3f0ff'], ['#22c08e', '#eafaf3'],
    ['#f0a422', '#fef7e8'], ['#fb7185', '#fff0f3'], ['#2dd4bf', '#edfcfa'],
];

export default function Avatar({ name, src, size = 'md', className = '' }) {
    const sizeMap = { sm: 32, md: 40, lg: 48, xl: 64 };
    const fontSize = { sm: 11, md: 13, lg: 15, xl: 18 };
    const dim = sizeMap[size] || 40;
    const initials = name?.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase() || '?';
    const idx = name ? name.charCodeAt(0) % palette.length : 0;
    const [fg, bg] = palette[idx];

    if (src) return <img src={src} alt={name} className={className} style={{ width: dim, height: dim, borderRadius: 'var(--radius-full)', objectFit: 'cover' }} />;

    return (
        <div
            className={`flex items-center justify-center font-semibold shrink-0 ${className}`}
            style={{ width: dim, height: dim, borderRadius: 'var(--radius-full)', backgroundColor: bg, color: fg, fontSize: fontSize[size] }}
            title={name}
        >
            {initials}
        </div>
    );
}
