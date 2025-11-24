import React from 'react';
import Label from '../../atoms/Label/Label';
import Select from '../../atoms/Select/Select';
import './SelectField.css';

export default function SelectField({
    label,
    id,
    required = false,
    ...selectProps
}) {
    return (
        <div className="select-field">
            <Label htmlFor={id} required={required}>{label}</Label>
            <Select id={id} {...selectProps} />
        </div>
    );
}
