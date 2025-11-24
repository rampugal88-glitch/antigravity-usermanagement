import React, { useState } from 'react';

export default function AddUserForm({ onUserAdded, onNotification }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'User'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validateEmail = (email) => {
        return /^[A-Za-z0-9+_.-]+@(.+)$/.test(email);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Client-side email validation
        if (!validateEmail(formData.email)) {
            onNotification('Please enter a valid email address', 'error');
            return;
        }

        try {
            const response = await fetch('/user/add', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                onNotification('User created successfully', 'success');
                onUserAdded();
                setFormData({ name: '', email: '', password: '', role: 'User' });
            } else {
                // Handle specific error cases
                onNotification(data.detail || 'Failed to create user', 'error');
            }
        } catch (error) {
            onNotification('Error adding user', 'error');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Add New User</h2>
            <div>
                <label htmlFor="name">Name</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <label htmlFor="email">Email</label>
                <input
                    type="text"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <label htmlFor="password">Password</label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <label htmlFor="role">Role</label>
                <select
                    id="role"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                >
                    <option value="User">User</option>
                    <option value="Admin">Admin</option>
                </select>
            </div>
            <button type="submit">Add User</button>
        </form>
    );
}
