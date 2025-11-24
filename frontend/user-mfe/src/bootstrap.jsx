import React from 'react';
import ReactDOM from 'react-dom/client';
import UserManagementPage from './components/pages/UserManagementPage/UserManagementPage';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <UserManagementPage />
    </React.StrictMode>
);
