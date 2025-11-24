import React from 'react';
import './Label.css';

export default function Label({ htmlFor, children, required = false }) {
    return (
        <label htmlFor={htmlFor} className="label">
            {children}
            {required && <span className="label-required">*</span>}
        </label>
    );
}
