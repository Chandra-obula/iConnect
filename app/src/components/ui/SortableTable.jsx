import React, { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

export default function SortableTable({ columns, data, onRowClick }) {
    const [sortKey, setSortKey] = useState(null);
    const [sortDir, setSortDir] = useState('asc');

    const handleSort = (key) => {
        if (!key) return;
        if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSortKey(key); setSortDir('asc'); }
    };

    const sorted = sortKey
        ? [...data].sort((a, b) => {
            const va = a[sortKey], vb = b[sortKey];
            const cmp = typeof va === 'number' ? va - vb : String(va).localeCompare(String(vb));
            return sortDir === 'asc' ? cmp : -cmp;
        })
        : data;

    return (
        <div className="overflow-x-auto" style={{ borderRadius: 'var(--radius-lg)' }}>
            <table className="w-full text-sm">
                <thead>
                    <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                        {columns.map(col => (
                            <th
                                key={col.key}
                                className={`text-left px-5 py-3 text-[11px] font-semibold uppercase tracking-wider ${col.sortable ? 'cursor-pointer select-none' : ''}`}
                                style={{ color: 'var(--color-text-muted)' }}
                                onClick={() => col.sortable && handleSort(col.key)}
                            >
                                <span className="inline-flex items-center gap-1.5">
                                    {col.label}
                                    {col.sortable && (
                                        <span className="inline-flex flex-col -space-y-[3px]">
                                            <ChevronUp className="w-3 h-3" style={{ color: sortKey === col.key && sortDir === 'asc' ? 'var(--color-accent)' : 'var(--color-text-disabled)', strokeWidth: sortKey === col.key && sortDir === 'asc' ? 2.5 : 1.5 }} />
                                            <ChevronDown className="w-3 h-3" style={{ color: sortKey === col.key && sortDir === 'desc' ? 'var(--color-accent)' : 'var(--color-text-disabled)', strokeWidth: sortKey === col.key && sortDir === 'desc' ? 2.5 : 1.5 }} />
                                        </span>
                                    )}
                                </span>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {sorted.map((row, idx) => (
                        <tr
                            key={row.id || idx}
                            className={`${onRowClick ? 'cursor-pointer' : ''}`}
                            style={{ borderBottom: '1px solid var(--color-border)', transition: 'background-color var(--duration-fast) ease' }}
                            onClick={() => onRowClick?.(row)}
                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--color-sidebar-hover)'}
                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                            {columns.map(col => (
                                <td key={col.key} className="px-5 py-3.5" style={{ color: 'var(--color-text-primary)' }}>
                                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
