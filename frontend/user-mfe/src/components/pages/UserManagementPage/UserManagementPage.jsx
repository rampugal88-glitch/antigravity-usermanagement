import React, { useState } from 'react';
import UserForm from '../../organisms/UserForm/UserForm';
import UserTable from '../../organisms/UserTable/UserTable';
import Notification from '../../atoms/Notification/Notification';
import { useUsers } from '../../../hooks/useUsers';
import { useNotification } from '../../../hooks/useNotification';
import './UserManagementPage.css';

export default function UserManagementPage() {
    const { users, loading, error, addUser, updateUser } = useUsers();
    const { notification, showNotification, hideNotification } = useNotification();
    const [editingUser, setEditingUser] = useState(null);

    const handleAddUser = async (userData) => {
        try {
            await addUser(userData);
            showNotification('User created successfully', 'success');
        } catch (error) {
            showNotification(error.message, 'error');
        }
    };

    const handleUpdateUser = async (userData) => {
        try {
            await updateUser(editingUser.id, userData);
            showNotification('User updated successfully', 'success');
            setEditingUser(null);
        } catch (error) {
            showNotification(error.message, 'error');
        }
    };

    const handleEdit = (user) => {
        setEditingUser(user);
    };

    const handleCancelEdit = () => {
        setEditingUser(null);
    };

    if (loading) {
        return <div className="page-loading">Loading users...</div>;
    }

    if (error) {
        return <div className="page-error">Error: {error}</div>;
    }

    return (
        <div className="user-management-page">
            <Notification
                message={notification.message}
                type={notification.type}
                onClose={hideNotification}
            />

            {editingUser ? (
                <UserForm
                    mode="edit"
                    initialData={editingUser}
                    onSubmit={handleUpdateUser}
                    onCancel={handleCancelEdit}
                />
            ) : (
                <>
                    <UserForm mode="add" onSubmit={handleAddUser} />
                    <UserTable users={users} onEdit={handleEdit} />
                </>
            )}
        </div>
    );
}
