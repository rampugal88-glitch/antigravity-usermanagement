import React from 'react';
import Label from '../../atoms/Label/Label';
import Input from '../../atoms/Input/Input';
import './FormField.css';

export default function FormField({
    label,
    error,
    id,
    required = false,
    ...inputProps
}) {
    return (
        <div className="form-field">
            <Label htmlFor={id} required={required}>{label}</Label>
            <Input id={id} error={error} {...inputProps} />
            {error && <span className="form-field-error">{error}</span>}
        </div>
    );
}
