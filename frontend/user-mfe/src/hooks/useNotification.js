import { useState } from 'react';

export function useNotification() {
    const [notification, setNotification] = useState({ message: '', type: '' });

    const showNotification = (message, type = 'info') => {
        setNotification({ message, type });
    };

    const hideNotification = () => {
        setNotification({ message: '', type: '' });
    };

    return {
        notification,
        showNotification,
        hideNotification,
    };
}
