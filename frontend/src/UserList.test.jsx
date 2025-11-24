import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import UserList from './UserList';

describe('UserList Component', () => {
    it('displays a loading message initially', () => {
        render(<UserList />);
        expect(screen.getByText(/loading/i)).toBeInTheDocument();
    });

    it('displays a list of users with role and status', async () => {
        global.fetch = vi.fn(() =>
            Promise.resolve({
                ok: true,
                json: () => Promise.resolve([
                    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
                    { id: 2, name: 'Jane Doe', email: 'jane@example.com', role: 'User', status: 'Inactive' },
                ]),
            })
        );

        render(<UserList />);

        expect(await screen.findByText(/John Doe/)).toBeInTheDocument();
        expect(await screen.findByText(/Jane Doe/)).toBeInTheDocument();

        // Check for role and status in table
        const table = await screen.findByRole('table');
        expect(table).toHaveTextContent('Admin');
        expect(table).toHaveTextContent('Active');
        expect(table).toHaveTextContent('Inactive');
    });

    it('shows empty state message when no users', async () => {
        global.fetch = vi.fn(() =>
            Promise.resolve({
                ok: true,
                json: () => Promise.resolve([]),
            })
        );

        render(<UserList />);

        expect(await screen.findByText(/no users found/i)).toBeInTheDocument();
    });

    it('displays an error message if fetch fails', async () => {
        global.fetch = vi.fn(() => Promise.reject(new Error('API Error')));

        render(<UserList />);

        expect(await screen.findByText(/error/i)).toBeInTheDocument();
    });
});
