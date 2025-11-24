import React from 'react';
import Button from '../../atoms/Button/Button';
import './TableRow.css';

export default function TableRow({ user, onEdit }) {
    return (
        <tr className="table-row">
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td><span className={`role-badge role-${user.role.toLowerCase()}`}>{user.role}</span></td>
            <td><span className={`status-badge status-${user.status.toLowerCase()}`}>{user.status}</span></td>
            <td>
                <Button variant="warning" onClick={() => onEdit(user)}>
                    Edit
                </Button>
            </td>
        </tr>
    );
}
