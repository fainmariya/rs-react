import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ErrorBoundary } from './ErrorBoundary';
import { ErrorTrigger } from './ErrorTrigger';

describe('ErrorBoundary', () => {
  it('renders children when there is no error', () => {
    render(
      <ErrorBoundary>
        <p>Weather Dashboard</p>
      </ErrorBoundary>,
    );

    expect(screen.getByText('Weather Dashboard')).toBeInTheDocument();
  });

  it('displays fallback UI when an error occurs', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    try {
      render(
        <ErrorBoundary>
          <ErrorTrigger />
        </ErrorBoundary>,
      );

      fireEvent.click(
        screen.getByRole('button', {
          name: 'Test Error Boundary',
        }),
      );

      expect(screen.getByText('Something went wrong.')).toBeInTheDocument();

      expect(consoleSpy).toHaveBeenCalled();
    } finally {
      consoleSpy.mockRestore();
    }
  });
});
