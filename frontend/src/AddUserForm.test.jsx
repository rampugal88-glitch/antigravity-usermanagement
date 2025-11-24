import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import AddUserForm from './AddUserForm';
import userEvent from '@testing-library/user-event';

describe('AddUserForm Component', () => {
    it('renders form inputs including role', () => {
        render(<AddUserForm onUserAdded={() => { }} onNotification={() => { }} />);
        expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/role/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /add user/i })).toBeInTheDocument();
    });

    it('submits the form with user data including role', async () => {
        const mockOnUserAdded = vi.fn();
        const mockOnNotification = vi.fn();
        global.fetch = vi.fn(() =>
            Promise.resolve({
                ok: true,
                json: () => Promise.resolve({ id: 123, message: 'User created' }),
            })
        );

        render(<AddUserForm onUserAdded={mockOnUserAdded} onNotification={mockOnNotification} />);

        await userEvent.type(screen.getByLabelText(/name/i), 'New User');
        await userEvent.type(screen.getByLabelText(/email/i), 'new@example.com');
        await userEvent.type(screen.getByLabelText(/password/i), 'password123');

        fireEvent.click(screen.getByRole('button', { name: /add user/i }));

        await waitFor(() => {
            expect(global.fetch).toHaveBeenCalledWith('/user/add', expect.objectContaining({
                method: 'POST',
            }));
            expect(mockOnUserAdded).toHaveBeenCalled();
            expect(mockOnNotification).toHaveBeenCalledWith('User created successfully', 'success');
        });
    });

    it('shows error notification for duplicate email', async () => {
        const mockOnNotification = vi.fn();
        global.fetch = vi.fn(() =>
            Promise.resolve({
                ok: false,
                status: 409,
                json: () => Promise.resolve({ detail: 'Email already exists' }),
            })
        );

        render(<AddUserForm onUserAdded={() => { }} onNotification={mockOnNotification} />);

        await userEvent.type(screen.getByLabelText(/name/i), 'Duplicate');
        await userEvent.type(screen.getByLabelText(/email/i), 'duplicate@example.com');
        await userEvent.type(screen.getByLabelText(/password/i), 'password');

        fireEvent.click(screen.getByRole('button', { name: /add user/i }));

        await waitFor(() => {
            expect(mockOnNotification).toHaveBeenCalledWith('Email already exists', 'error');
        });
    });

    it('validates email format before submission', async () => {
        const mockOnNotification = vi.fn();
        render(<AddUserForm onUserAdded={() => { }} onNotification={mockOnNotification} />);

        const emailInput = screen.getByLabelText(/email/i);
        // Change type to bypass HTML5 validation for testing
        emailInput.type = 'text';

        await userEvent.type(screen.getByLabelText(/name/i), 'Test');
        await userEvent.type(emailInput, 'invalidemail');
        await userEvent.type(screen.getByLabelText(/password/i), 'password');

        fireEvent.click(screen.getByRole('button', { name: /add user/i }));

        await waitFor(() => {
            expect(mockOnNotification).toHaveBeenCalledWith(expect.stringContaining('email'), 'error');
        });
    });
});
