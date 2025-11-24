import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import FormField from './FormField';

describe('FormField Molecule', () => {
    it('renders label and input', () => {
        render(<FormField label="Username" id="username" value="" onChange={() => { }} />);
        expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
    });

    it('displays error message when error prop is provided', () => {
        render(
            <FormField
                label="Email"
                id="email"
                value=""
                onChange={() => { }}
                error="Invalid email"
            />
        );
        expect(screen.getByText(/invalid email/i)).toBeInTheDocument();
    });

    it('applies error class to input when error exists', () => {
        render(
            <FormField
                label="Email"
                id="email"
                value=""
                onChange={() => { }}
                error="Invalid"
            />
        );
        const input = screen.getByLabelText(/email/i);
        expect(input).toHaveClass('input-error');
    });

    it('shows required indicator when required is true', () => {
        render(
            <FormField
                label="Name"
                id="name"
                value=""
                onChange={() => { }}
                required
            />
        );
        expect(screen.getByText('*')).toBeInTheDocument();
    });
});
