import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SearchBar } from './SearchBar';

const props = {
  city: 'Haifa',
  units: 'metric' as const,
  setCity: vi.fn(),
  setUnits: vi.fn(),
  onSearch: vi.fn(),
};

describe('SearchBar', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('displays the current city', () => {
    render(<SearchBar {...props} />);

    expect(screen.getByDisplayValue('Haifa')).toBeTruthy();
  });

  it('calls setCity when input changes', () => {
    render(<SearchBar {...props} />);

    fireEvent.change(screen.getByPlaceholderText('Enter city'), {
      target: { value: 'London' },
    });

    expect(props.setCity).toHaveBeenCalledWith('London');
  });

  it('calls setUnits when units change', () => {
    render(<SearchBar {...props} />);

    fireEvent.change(screen.getByRole('combobox'), {
      target: { value: 'imperial' },
    });

    expect(props.setUnits).toHaveBeenCalledWith('imperial');
  });

  it('calls onSearch when Search is clicked', () => {
    render(<SearchBar {...props} />);

    fireEvent.click(screen.getByRole('button', { name: 'Search' }));

    expect(props.onSearch).toHaveBeenCalledTimes(1);
  });

  it('disables Search when city is empty', () => {
    render(<SearchBar {...props} city="" />);

    expect(screen.getByRole('button', { name: 'Search' })).toBeDisabled();
  });

  it('disables Search when city contains only spaces', () => {
    render(<SearchBar {...props} city="   " />);

    expect(screen.getByRole('button', { name: 'Search' })).toBeDisabled();
  });
});
