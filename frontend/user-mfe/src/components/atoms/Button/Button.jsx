import React from 'react';
import './Button.css';

export default function Button({
    children,
    variant = 'primary',
    onClick,
    disabled = false,
    type = 'button',
    ...props
}) {
    return (
        <button
            type={type}
            className={`btn btn-${variant}`}
            onClick={onClick}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
}
