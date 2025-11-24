import React, { useEffect, useState } from 'react';
import EditUserForm from './EditUserForm';

export default function UserList({ refreshTrigger }) {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingUser, setEditingUser] = useState(null);

    useEffect(() => {
        fetchUsers();
    }, [refreshTrigger]);

    const fetchUsers = () => {
        setLoading(true);
        fetch('/user/all')
            .then(res => {
                if (!res.ok) throw new Error('API Error');
                return res.json();
            })
            .then(data => {
                setUsers(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    };

    const handleEdit = (user) => {
        setEditingUser(user);
    };

    const handleUserUpdated = () => {
        setEditingUser(null);
        fetchUsers();
    };

    const handleCancelEdit = () => {
        setEditingUser(null);
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    if (editingUser) {
        return (
            <EditUserForm
                user={editingUser}
                onUserUpdated={handleUserUpdated}
                onCancel={handleCancelEdit}
            />
        );
    }

    if (users.length === 0) {
        return (
            <div className="empty-state">
                <h3>No users found</h3>
                <p>Add your first user using the form above.</p>
            </div>
        );
    }

    return (
        <div>
            <h2>User List</h2>
            <table className="user-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(user => (
                        <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.role}</td>
                            <td>{user.status}</td>
                            <td>
                                <button onClick={() => handleEdit(user)} className="edit-btn">
                                    Edit
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
