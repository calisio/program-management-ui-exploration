import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Badge } from '../../components/ui/Badge';

describe('Badge component', () => {
  it('renders with default info variant', () => {
    render(<Badge>Info Badge</Badge>);

    const badge = screen.getByText('Info Badge');
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveClass('badge', 'badge-info');
  });

  it('renders with success variant', () => {
    render(<Badge variant="success">Success</Badge>);

    const badge = screen.getByText('Success');
    expect(badge).toHaveClass('badge-success');
  });

  it('renders with different sizes', () => {
    render(<Badge size="xs">Small Badge</Badge>);

    const badge = screen.getByText('Small Badge');
    expect(badge).toHaveClass('badge-xs');
  });

  it('applies custom className', () => {
    render(<Badge className="custom-class">Custom Badge</Badge>);

    const badge = screen.getByText('Custom Badge');
    expect(badge).toHaveClass('custom-class');
  });
});