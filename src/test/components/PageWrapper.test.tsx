import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { PageWrapper } from '../../components/ui/PageWrapper';

describe('PageWrapper component', () => {
  it('renders with title and content', () => {
    render(
      <PageWrapper title="Test Page">
        <p>Page content</p>
      </PageWrapper>
    );

    expect(screen.getByText('Test Page')).toBeInTheDocument();
    expect(screen.getByText('Page content')).toBeInTheDocument();
  });

  it('renders with breadcrumbs', () => {
    const breadcrumbs = [
      { label: 'Home', href: '/' },
      { label: 'Page Title' }
    ];

    render(
      <PageWrapper title="Test Page" breadcrumbs={breadcrumbs}>
        <p>Content</p>
      </PageWrapper>
    );

    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Page Title')).toBeInTheDocument();
    expect(screen.getByText('Test Page')).toBeInTheDocument();
  });

  it('renders with actions', () => {
    render(
      <PageWrapper title="Test Page" actions={<button>Action Button</button>}>
        <p>Content</p>
      </PageWrapper>
    );

    expect(screen.getByRole('button', { name: 'Action Button' })).toBeInTheDocument();
  });
});