import type { Units } from '../types/weather';

export function formatTemperature(tempC: number, units: Units): string {
  const temperature = units === 'metric' ? tempC : (tempC * 9) / 5 + 32;
  const symbol = units === 'metric' ? '°C' : '°F';
  return `${temperature.toFixed(1)}${symbol}`;
}
