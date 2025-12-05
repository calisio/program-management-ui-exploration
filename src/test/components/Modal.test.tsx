import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Modal } from '../../components/ui/Modal';

describe('Modal component', () => {
  const onClose = vi.fn();

  beforeEach(() => {
    onClose.mockClear();
  });

  it('renders when open', async () => {
    await act(async () => {
      render(
        <Modal isOpen={true} onClose={onClose}>
          <p>Modal content</p>
        </Modal>
      );
    });

    expect(screen.getByText('Modal content')).toBeInTheDocument();
  });

  it('does not render when closed', async () => {
    await act(async () => {
      render(
        <Modal isOpen={false} onClose={onClose}>
          <p>Modal content</p>
        </Modal>
      );
    });

    expect(screen.queryByText('Modal content')).not.toBeInTheDocument();
  });

  it('renders with title', async () => {
    await act(async () => {
      render(
        <Modal isOpen={true} onClose={onClose} title="Test Modal">
          <p>Content</p>
        </Modal>
      );
    });

    expect(screen.getByRole('heading', { name: 'Test Modal' })).toBeInTheDocument();
  });

  it('calls onClose when escape key is pressed', async () => {
    await act(async () => {
      render(
        <Modal isOpen={true} onClose={onClose}>
          <p>Content</p>
        </Modal>
      );
    });

    await act(async () => {
      fireEvent.keyDown(document, { key: 'Escape' });
    });

    expect(onClose).toHaveBeenCalled();
  });
});