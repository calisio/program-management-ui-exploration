import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Spinner } from '../../components/ui/Spinner';

describe('Spinner component', () => {
  it('renders with default spinner variant', () => {
    render(<Spinner />);

    const spinner = screen.getByRole('status', { name: 'Loading' });
    expect(spinner).toBeInTheDocument();
    expect(spinner).toHaveClass('animate-spin');
  });

  it('renders with different sizes', () => {
    render(<Spinner size="lg" />);

    const spinner = screen.getByRole('status', { name: 'Loading' });
    expect(spinner).toHaveClass('w-12', 'h-12');
  });

  it('renders with dots variant', () => {
    render(<Spinner variant="dots" />);

    const spinner = screen.getByRole('status', { name: 'Loading' });
    expect(spinner).toBeInTheDocument();
    // Check for dot elements
    expect(spinner.children.length).toBe(3);
  });

  it('renders with different colors', () => {
    render(<Spinner color="success" />);

    const spinner = screen.getByRole('status', { name: 'Loading' });
    expect(spinner).toHaveClass('text-success');
  });
});