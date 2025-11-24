import React from 'react';
import TableRow from '../../molecules/TableRow/TableRow';
import './UserTable.css';

export default function UserTable({ users, onEdit }) {
    if (users.length === 0) {
        return (
            <div className="user-table-empty">
                <h3>No users found</h3>
                <p>Add your first user using the form above.</p>
            </div>
        );
    }

    return (
        <div className="user-table-container">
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
                        <TableRow key={user.id} user={user} onEdit={onEdit} />
                    ))}
                </tbody>
            </table>
        </div>
    );
}
