import type { City, Weather, Status } from '../types/weather';
import { formatTemperature } from '../utils/temperature';

export function WeatherCard({
  weather,
  foundCity,
  status,
  error,
  units,
  onSave,
}: WeatherCardProps) {
  if (status === 'idle') {
    return <p>Enter a city to discover the weather</p>;
  }
  if (status === 'loading') {
    return <p>Information upload...</p>;
  }
  if (status === 'error') {
    return <p>{error}</p>;
  }
  if (!weather || !foundCity) {
    return null;
  }

  return (
    <section className="weather-card">
      <h3 className="weather-city">{foundCity.name}</h3>
      <p className="weather-temperature">{formatTemperature(weather.tempC, units)}</p>
      <button className="save-button" type="button" onClick={onSave}>
        Save this place
      </button>
    </section>
  );
}
export interface WeatherCardProps {
  weather: Weather | null;
  foundCity: City | null;
  status: Status;
  error: string;
  units: 'metric' | 'imperial';
  onSave: () => void;
}
