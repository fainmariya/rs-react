import type { City, Weather, Status } from '../types/weather';
export function WeatherCard({ weather, foundCity, status, error, units }: WeatherCardProps) {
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
  const temperature = units === 'metric' ? weather.tempC : (weather.tempC * 9) / 5 + 32;
  const temperatureSymbol = units === 'metric' ? '°C' : '°F';
  return (
    <section>
      <h3>{foundCity.name}</h3>
      <p>
        {temperature.toFixed(1)}
        {temperatureSymbol}
      </p>
    </section>
  );
}
export interface WeatherCardProps {
  weather: Weather | null;
  foundCity: City | null;
  status: Status;
  error: string;
  units: 'metric' | 'imperial';
}
