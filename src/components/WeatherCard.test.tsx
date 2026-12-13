import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { WeatherCard } from './WeatherCard';
import type { WeatherCardProps } from './WeatherCard';

const props: WeatherCardProps = {
  weather: {
    tempC: 20,
    code: 0,
    fetchedAt: 1000,
  },
  foundCity: {
    id: 1,
    name: 'Haifa',
    latitude: 32.8,
    longitude: 34.9,
  },
  status: 'success',
  error: '',
  units: 'metric',
  onSave: vi.fn(),
};

describe('WeatherCard', () => {
  it('displays initial message', () => {
    render(<WeatherCard {...props} status="idle" />);

    expect(screen.getByText('Enter a city to discover the weather')).toBeInTheDocument();
  });

  it('displays loading message', () => {
    render(<WeatherCard {...props} status="loading" />);

    expect(screen.getByText('Information upload...')).toBeInTheDocument();
  });

  it('displays an error message', () => {
    render(<WeatherCard {...props} status="error" error="City not found" />);

    expect(screen.getByText('City not found')).toBeInTheDocument();
  });

  it('displays city name and Celsius temperature', () => {
    render(<WeatherCard {...props} />);

    expect(screen.getByText('Haifa')).toBeInTheDocument();
    expect(screen.getByText('20.0°C')).toBeInTheDocument();
  });

  it('displays temperature in Fahrenheit', () => {
    render(<WeatherCard {...props} units="imperial" />);

    expect(screen.getByText('68.0°F')).toBeInTheDocument();
  });

  it('calls onSave when Save button is clicked', () => {
    render(<WeatherCard {...props} />);

    fireEvent.click(screen.getByRole('button', { name: 'Save this place' }));

    expect(props.onSave).toHaveBeenCalledTimes(1);
  });

  it('renders nothing when weather is missing', () => {
    const { container } = render(<WeatherCard {...props} weather={null} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('renders nothing when city is missing', () => {
    const { container } = render(<WeatherCard {...props} foundCity={null} />);

    expect(container).toBeEmptyDOMElement();
  });
});
