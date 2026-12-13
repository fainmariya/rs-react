import type { City, GeocodingResponse, Weather, WeatherResponse, Units } from '../types/weather';

export async function getCityCoordinates(city: string, signal?: AbortSignal): Promise<City> {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error('Failed to fetch city');
  }
  const data: GeocodingResponse = await response.json();
  if (!data.results || data.results.length === 0) {
    throw new Error('City not found');
  }
  return data.results[0];
}
export async function getWeather(
  latitude: number,
  longitude: number,
  units: Units,
  signal?: AbortSignal,
): Promise<Weather> {
  const temperatureUnit = units === 'metric' ? 'celsius' : 'fahrenheit';
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&temperature_unit=${temperatureUnit}`;
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error('Failed to fetch weather');
  }
  const data: WeatherResponse = await response.json();
  const temperature = data.current.temperature_2m;
  const tempC = units === 'metric' ? temperature : ((temperature - 32) * 5) / 9;
  return {
    tempC,
    code: data.current.weather_code,
    fetchedAt: Date.now(),
  };
}
