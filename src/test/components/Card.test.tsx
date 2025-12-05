import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Card } from '../../components/ui/Card';

describe('Card component', () => {
  it('renders with basic content', () => {
    render(
      <Card>
        <p>Card content</p>
      </Card>
    );

    expect(screen.getByText('Card content')).toBeInTheDocument();
    expect(screen.getByRole('article')).toHaveClass('card', 'bg-white');
  });

  it('renders with title and actions', () => {
    render(
      <Card title="Test Title" actions={<button>Action</button>}>
        <p>Content</p>
      </Card>
    );

    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Action' })).toBeInTheDocument();
  });

  it('applies correct padding classes', () => {
    render(
      <Card padding="lg">
        <p>Large padding content</p>
      </Card>
    );

    const card = screen.getByRole('article');
    expect(card).toHaveClass('p-8');
  });
});