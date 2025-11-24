import React, { lazy, Suspense } from 'react';
import './App.css';

const UserManagementPage = lazy(() => import('userMfe/UserManagementPage'));

function App() {
    return (
        <div className="shell-app">
            <header className="shell-header">
                <h1>User Management System</h1>
                <nav>
                    <span>Micro Frontend Architecture</span>
                </nav>
            </header>
            <main className="shell-content">
                <Suspense fallback={<div className="loading">Loading User Management...</div>}>
                    <UserManagementPage />
                </Suspense>
            </main>
        </div>
    );
}

export default App;
