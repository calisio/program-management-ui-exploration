import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { StatCard } from '../../components/ui/StatCard';

describe('StatCard component', () => {
  it('renders with title and value', () => {
    render(<StatCard title="Total Users" value="1,234" />);

    expect(screen.getByText('Total Users')).toBeInTheDocument();
    expect(screen.getByText('1,234')).toBeInTheDocument();
  });

  it('renders with change indicator', () => {
    render(
      <StatCard
        title="Growth"
        value="100"
        change={{
          value: 12,
          type: 'increase',
          period: 'from last month'
        }}
      />
    );

    expect(screen.getByText('12%')).toBeInTheDocument();
    expect(screen.getByText('from last month')).toBeInTheDocument();
  });

  it('shows loading state', () => {
    render(<StatCard title="Test" value="0" loading={true} />);

    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument();
    expect(screen.queryByText('Test')).not.toBeInTheDocument();
  });

  it('shows error state', () => {
    render(<StatCard title="Test" value="0" error={true} />);

    expect(screen.getByText('Error loading data')).toBeInTheDocument();
  });

  it('renders with icon', () => {
    render(
      <StatCard
        title="Test"
        value="100"
        icon={<div data-testid="test-icon">Icon</div>}
      />
    );

    expect(screen.getByTestId('test-icon')).toBeInTheDocument();
  });
});