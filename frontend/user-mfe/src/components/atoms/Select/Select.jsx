import React from 'react';
import './Select.css';

export default function Select({
    options = [],
    value,
    onChange,
    id,
    name,
    ...props
}) {
    return (
        <select
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            className="select"
            {...props}
        >
            {options.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    );
}
