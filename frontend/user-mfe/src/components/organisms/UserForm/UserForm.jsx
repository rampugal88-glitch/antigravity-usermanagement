import React, { useState } from 'react';
import FormField from '../../molecules/FormField/FormField';
import SelectField from '../../molecules/SelectField/SelectField';
import Button from '../../atoms/Button/Button';
import './UserForm.css';

const ROLE_OPTIONS = [
    { value: 'User', label: 'User' },
    { value: 'Admin', label: 'Admin' },
];

const STATUS_OPTIONS = [
    { value: 'Active', label: 'Active' },
    { value: 'Inactive', label: 'Inactive' },
];

export default function UserForm({
    mode = 'add',
    initialData = {},
    onSubmit,
    onCancel
}) {
    const [formData, setFormData] = useState({
        name: initialData.name || '',
        email: initialData.email || '',
        password: initialData.password || '',
        role: initialData.role || 'User',
        status: initialData.status || 'Active',
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateEmail = (email) => {
        return /^[A-Za-z0-9+_.-]+@(.+)$/.test(email);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        else if (!validateEmail(formData.email)) newErrors.email = 'Invalid email format';

        if (mode === 'add' && !formData.password.trim()) {
            newErrors.password = 'Password is required';
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        try {
            await onSubmit(formData);
            // Reset form if adding
            if (mode === 'add') {
                setFormData({
                    name: '',
                    email: '',
                    password: '',
                    role: 'User',
                    status: 'Active',
                });
            }
        } catch (error) {
            // Error handling is done by parent component
        }
    };

    return (
        <form onSubmit={handleSubmit} className="user-form">
            <h3>{mode === 'add' ? 'Add New User' : 'Edit User'}</h3>

            <FormField
                label="Name"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
                required
            />

            <FormField
                label="Email"
                id="email"
                name="email"
                type="text"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                required
            />

            {mode === 'add' && (
                <FormField
                    label="Password"
                    id="password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    error={errors.password}
                    required
                />
            )}

            <SelectField
                label="Role"
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                options={ROLE_OPTIONS}
            />

            {mode === 'edit' && (
                <SelectField
                    label="Status"
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    options={STATUS_OPTIONS}
                />
            )}

            <div className="user-form-actions">
                <Button type="submit" variant="primary">
                    {mode === 'add' ? 'Add User' : 'Save Changes'}
                </Button>
                {mode === 'edit' && onCancel && (
                    <Button type="button" variant="secondary" onClick={onCancel}>
                        Cancel
                    </Button>
                )}
            </div>
        </form>
    );
}
