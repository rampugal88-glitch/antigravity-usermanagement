import React, { useEffect } from 'react';
import './Notification.css';

export default function Notification({ message, type = 'info', onClose, duration = 3000 }) {
    useEffect(() => {
        if (message && duration > 0) {
            const timer = setTimeout(() => {
                onClose();
            }, duration);
            return () => clearTimeout(timer);
        }
    }, [message, duration, onClose]);

    if (!message) return null;

    return (
        <div className={`notification notification-${type}`}>
            <span className="notification-message">{message}</span>
            <button onClick={onClose} className="notification-close">×</button>
        </div>
    );
}
