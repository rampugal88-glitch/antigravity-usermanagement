import React from 'react';
import './Input.css';

export default function Input({
    type = 'text',
    value,
    onChange,
    placeholder,
    error,
    id,
    name,
    required = false,
    ...props
}) {
    return (
        <input
            type={type}
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            className={`input ${error ? 'input-error' : ''}`}
            {...props}
        />
    );
}
