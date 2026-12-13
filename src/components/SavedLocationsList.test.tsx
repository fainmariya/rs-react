import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { SavedLocationsList } from './SavedLocationsList';
import type { SavedLocation } from '../types/weather';

const location: SavedLocation = {
  id: '1',
  name: 'Haifa',
  latitude: 32.8,
  longitude: 34.9,
  units: 'metric',
  status: 'success',
  weather: {
    tempC: 20,
    code: 0,
    fetchedAt: 1000,
  },
};

const props = {
  savedLocations: [location],
  onRemove: vi.fn(),
  onRefresh: vi.fn(),
};

describe('SavedLocationsList', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('displays saved city and temperature', () => {
    render(<SavedLocationsList {...props} />);

    expect(screen.getByText('Haifa')).toBeInTheDocument();
    expect(screen.getByText('20.0°C')).toBeInTheDocument();
  });

  it('displays an empty list', () => {
    render(<SavedLocationsList {...props} savedLocations={[]} />);

    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  });

  it('displays loading and disables Refresh', () => {
    render(<SavedLocationsList {...props} savedLocations={[{ ...location, status: 'loading' }]} />);

    expect(screen.getByText('Loading weather...')).toBeInTheDocument();

    expect(screen.getByRole('button', { name: 'Refresh' })).toBeDisabled();

    expect(screen.getByRole('button', { name: 'Delete' })).toBeEnabled();
  });

  it('displays an error message', () => {
    render(
      <SavedLocationsList
        {...props}
        savedLocations={[
          {
            ...location,
            status: 'error',
            error: 'Failed to fetch',
          },
        ]}
      />,
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Failed to fetch');
  });

  it('calls onRemove with the correct city id', () => {
    render(<SavedLocationsList {...props} />);

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));

    expect(props.onRemove).toHaveBeenCalledWith('1');
  });

  it('refreshes only the selected city', () => {
    render(
      <SavedLocationsList
        {...props}
        savedLocations={[location, { ...location, id: '2', name: 'London' }]}
      />,
    );

    const london = screen.getAllByRole('listitem')[1];

    fireEvent.click(within(london).getByRole('button', { name: 'Refresh' }));

    expect(props.onRefresh).toHaveBeenCalledWith('2');
    expect(props.onRefresh).toHaveBeenCalledTimes(1);
  });

  it('displays Fahrenheit temperature', () => {
    render(<SavedLocationsList {...props} savedLocations={[{ ...location, units: 'imperial' }]} />);

    expect(screen.getByText('68.0°F')).toBeInTheDocument();
  });

  it('handles a location without weather data', () => {
    render(
      <SavedLocationsList
        {...props}
        savedLocations={[{ ...location, weather: undefined, status: 'idle' }]}
      />,
    );

    expect(screen.getByText('Haifa')).toBeInTheDocument();
    expect(screen.queryByText('20.0°C')).not.toBeInTheDocument();
  });
});
