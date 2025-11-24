import { useState, useEffect, useCallback } from 'react';
import { userService } from '../services/userService';

export function useUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchUsers = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await userService.getAllUsers();
            setUsers(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    const addUser = async (userData) => {
        const result = await userService.createUser(userData);
        await fetchUsers();
        return result;
    };

    const updateUser = async (id, userData) => {
        const result = await userService.updateUser(id, userData);
        await fetchUsers();
        return result;
    };

    const deleteUser = async (id) => {
        await userService.deleteUser(id);
        await fetchUsers();
    };

    return {
        users,
        loading,
        error,
        addUser,
        updateUser,
        deleteUser,
        refreshUsers: fetchUsers,
    };
}
