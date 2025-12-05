import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Table } from '../../components/ui/Table';

interface TestData {
  id: number;
  name: string;
  status: string;
}

describe('Table component', () => {
  const testData: TestData[] = [
    { id: 1, name: 'Test 1', status: 'Active' },
    { id: 2, name: 'Test 2', status: 'Inactive' },
  ];

  const columns = [
    { key: 'id' as keyof TestData, label: 'ID' },
    { key: 'name' as keyof TestData, label: 'Name' },
    { key: 'status' as keyof TestData, label: 'Status', sortable: true },
  ];

  it('renders table with data', () => {
    render(<Table data={testData} columns={columns} />);

    expect(screen.getByText('Test 1')).toBeInTheDocument();
    expect(screen.getByText('Test 2')).toBeInTheDocument();
    expect(screen.getByText('Active')).toBeInTheDocument();
  });

  it('shows empty state when no data', () => {
    render(<Table data={[]} columns={columns} />);

    expect(screen.getByText('No data available')).toBeInTheDocument();
  });

  it('shows loading skeleton when loading', () => {
    render(<Table data={testData} columns={columns} loading={true} />);

    expect(screen.getByRole('table')).toBeInTheDocument();
    // Check for skeleton elements
    const skeletons = document.querySelectorAll('.skeleton');
    expect(skeletons.length).toBeGreaterThan(0);
  });

  it('renders sortable columns with correct styling', () => {
    render(<Table data={testData} columns={columns} />);

    const statusHeader = screen.getByText('Status').closest('th');
    expect(statusHeader).toHaveClass('cursor-pointer');
  });
});