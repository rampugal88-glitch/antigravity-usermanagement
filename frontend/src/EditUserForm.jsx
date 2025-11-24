import React, { useState } from 'react';

export default function EditUserForm({ user, onUserUpdated, onCancel }) {
    const [formData, setFormData] = useState({
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validateEmail = (email) => {
        return /^[A-Za-z0-9+_.-]+@(.+)$/.test(email);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!validateEmail(formData.email)) {
            setError('Invalid email format');
            return;
        }

        try {
            const response = await fetch(`/user/update/${user.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                onUserUpdated();
            } else {
                const data = await response.json();
                setError(data.detail || 'Failed to update user');
            }
        } catch (error) {
            setError('Error updating user');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="edit-user-form">
            <h3>Edit User</h3>
            {error && <div className="error-message">{error}</div>}

            <div>
                <label htmlFor="edit-name">Name</label>
                <input
                    type="text"
                    id="edit-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
            </div>

            <div>
                <div>
                    <label htmlFor="edit-email">Email</label>
                    <input
                        type="text"
                        id="edit-email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>
            </div>

            <div>
                <label htmlFor="edit-role">Role</label>
                <select
                    id="edit-role"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                >
                    <option value="User">User</option>
                    <option value="Admin">Admin</option>
                </select>
            </div>

            <div>
                <label htmlFor="edit-status">Status</label>
                <select
                    id="edit-status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>
            </div>

            <div className="form-actions">
                <button type="submit">Save</button>
                <button type="button" onClick={onCancel}>Cancel</button>
            </div>
        </form>
    );
}
