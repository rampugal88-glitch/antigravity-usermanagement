import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import UserForm from './UserForm';

describe('UserForm Organism', () => {
    it('renders add form with all fields', () => {
        render(<UserForm mode="add" onSubmit={() => { }} />);
        expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/role/i)).toBeInTheDocument();
    });

    it('renders edit form without password field', () => {
        const user = { name: 'John', email: 'john@test.com', role: 'User', status: 'Active' };
        render(<UserForm mode="edit" initialData={user} onSubmit={() => { }} />);
        expect(screen.queryByLabelText(/password/i)).not.toBeInTheDocument();
        expect(screen.getByLabelText(/status/i)).toBeInTheDocument();
    });

    it('validates required fields', async () => {
        const onSubmit = vi.fn();
        render(<UserForm mode="add" onSubmit={onSubmit} />);

        fireEvent.click(screen.getByRole('button', { name: /add user/i }));

        await waitFor(() => {
            expect(screen.getByText(/name is required/i)).toBeInTheDocument();
            expect(screen.getByText(/email is required/i)).toBeInTheDocument();
        });

        expect(onSubmit).not.toHaveBeenCalled();
    });

    it('validates email format', async () => {
        const onSubmit = vi.fn();
        render(<UserForm mode="add" onSubmit={onSubmit} />);

        await userEvent.type(screen.getByLabelText(/name/i), 'Test User');
        await userEvent.type(screen.getByLabelText(/email/i), 'invalidemail');
        await userEvent.type(screen.getByLabelText(/password/i), 'password');

        fireEvent.click(screen.getByRole('button', { name: /add user/i }));

        await waitFor(() => {
            expect(screen.getByText(/invalid email format/i)).toBeInTheDocument();
        });

        expect(onSubmit).not.toHaveBeenCalled();
    });

    it('submits form with valid data', async () => {
        const onSubmit = vi.fn().mockResolvedValue({});
        render(<UserForm mode="add" onSubmit={onSubmit} />);

        await userEvent.type(screen.getByLabelText(/name/i), 'John Doe');
        await userEvent.type(screen.getByLabelText(/email/i), 'john@example.com');
        await userEvent.type(screen.getByLabelText(/password/i), 'password123');

        fireEvent.click(screen.getByRole('button', { name: /add user/i }));

        await waitFor(() => {
            expect(onSubmit).toHaveBeenCalledWith(
                expect.objectContaining({
                    name: 'John Doe',
                    email: 'john@example.com',
                    password: 'password123',
                    role: 'User',
                })
            );
        });
    });

    it('calls onCancel when cancel button is clicked in edit mode', () => {
        const onCancel = vi.fn();
        const user = { name: 'John', email: 'john@test.com', role: 'User', status: 'Active' };
        render(<UserForm mode="edit" initialData={user} onSubmit={() => { }} onCancel={onCancel} />);

        fireEvent.click(screen.getByRole('button', { name: /cancel/i }));
        expect(onCancel).toHaveBeenCalled();
    });
});
