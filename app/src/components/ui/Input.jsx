import React from 'react';

const inputStyle = {
    width: '100%',
    padding: '10px 12px',
    fontSize: '14px',
    lineHeight: '1.5',
    color: 'var(--color-text-primary)',
    backgroundColor: 'var(--color-surface)',
    border: '1px solid var(--color-border-strong)',
    borderRadius: 'var(--radius-md)',
    outline: 'none',
    transition: 'var(--theme-transition), border-color var(--duration-fast) ease, box-shadow var(--duration-fast) ease',
};

const focusHandler = (e) => {
    e.target.style.borderColor = 'var(--color-accent)';
    e.target.style.boxShadow = '0 0 0 3px var(--color-ring)';
};

const blurHandler = (e) => {
    e.target.style.borderColor = 'var(--color-border-strong)';
    e.target.style.boxShadow = 'none';
};

export default function Input({ label, type = 'text', error, helperText, required, className = '', ...props }) {
    return (
        <div className={`space-y-1.5 ${className}`}>
            {label && <label className="block text-[13px] font-medium" style={{ color: 'var(--color-text-secondary)' }}>{label}{required && <span style={{ color: 'var(--color-danger)' }} className="ml-0.5">*</span>}</label>}
            <input type={type} style={{ ...inputStyle, ...(error && { borderColor: 'var(--color-danger)' }) }} onFocus={focusHandler} onBlur={blurHandler} {...props} />
            {error && <p className="text-xs" style={{ color: 'var(--color-danger)' }}>{error}</p>}
            {helperText && !error && <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{helperText}</p>}
        </div>
    );
}

export function Textarea({ label, error, helperText, required, rows = 4, className = '', ...props }) {
    return (
        <div className={`space-y-1.5 ${className}`}>
            {label && <label className="block text-[13px] font-medium" style={{ color: 'var(--color-text-secondary)' }}>{label}{required && <span style={{ color: 'var(--color-danger)' }} className="ml-0.5">*</span>}</label>}
            <textarea rows={rows} style={{ ...inputStyle, resize: 'none', ...(error && { borderColor: 'var(--color-danger)' }) }} onFocus={focusHandler} onBlur={blurHandler} {...props} />
            {error && <p className="text-xs" style={{ color: 'var(--color-danger)' }}>{error}</p>}
            {helperText && !error && <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{helperText}</p>}
        </div>
    );
}

export function Select({ label, options = [], error, required, className = '', ...props }) {
    return (
        <div className={`space-y-1.5 ${className}`}>
            {label && <label className="block text-[13px] font-medium" style={{ color: 'var(--color-text-secondary)' }}>{label}{required && <span style={{ color: 'var(--color-danger)' }} className="ml-0.5">*</span>}</label>}
            <select style={inputStyle} onFocus={focusHandler} onBlur={blurHandler} {...props}>
                <option value="">Select...</option>
                {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            {error && <p className="text-xs" style={{ color: 'var(--color-danger)' }}>{error}</p>}
        </div>
    );
}
