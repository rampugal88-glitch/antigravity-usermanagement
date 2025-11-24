import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import EditUserForm from './EditUserForm';
import userEvent from '@testing-library/user-event';

describe('EditUserForm Component', () => {
    const mockUser = {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        role: 'Admin',
        status: 'Active'
    };

    it('renders edit form with pre-filled data', () => {
        render(<EditUserForm user={mockUser} onUserUpdated={() => { }} onCancel={() => { }} />);

        expect(screen.getByDisplayValue('John Doe')).toBeInTheDocument();
        expect(screen.getByDisplayValue('john@example.com')).toBeInTheDocument();
        expect(screen.getByDisplayValue('Admin')).toBeInTheDocument();
        expect(screen.getByDisplayValue('Active')).toBeInTheDocument();
    });

    it('updates user on submit', async () => {
        const mockOnUserUpdated = vi.fn();
        global.fetch = vi.fn(() =>
            Promise.resolve({
                ok: true,
                json: () => Promise.resolve({ id: 1, name: 'John Updated', email: 'john@example.com' }),
            })
        );

        render(<EditUserForm user={mockUser} onUserUpdated={mockOnUserUpdated} onCancel={() => { }} />);

        const nameInput = screen.getByDisplayValue('John Doe');
        await userEvent.clear(nameInput);
        await userEvent.type(nameInput, 'John Updated');

        fireEvent.click(screen.getByRole('button', { name: /save/i }));

        await waitFor(() => {
            expect(global.fetch).toHaveBeenCalledWith('/user/update/1', expect.objectContaining({
                method: 'PUT',
            }));
            expect(mockOnUserUpdated).toHaveBeenCalled();
        });
    });

    it('calls onCancel when cancel button clicked', () => {
        const mockOnCancel = vi.fn();
        render(<EditUserForm user={mockUser} onUserUpdated={() => { }} onCancel={mockOnCancel} />);

        fireEvent.click(screen.getByRole('button', { name: /cancel/i }));
        expect(mockOnCancel).toHaveBeenCalled();
    });

    it('shows validation error for invalid email', async () => {
        render(<EditUserForm user={mockUser} onUserUpdated={() => { }} onCancel={() => { }} />);

        const emailInput = screen.getByDisplayValue('john@example.com');
        // Change the input type to bypass HTML5 validation for testing
        emailInput.type = 'text';

        await userEvent.clear(emailInput);
        await userEvent.type(emailInput, 'invalidemail');

        fireEvent.click(screen.getByRole('button', { name: /save/i }));

        expect(await screen.findByText(/invalid email/i)).toBeInTheDocument();
    });
});
