import { describe, it, expect } from 'vitest';
import { formatTemperature } from './temperature';

describe('formatTemperature', () => {
  it('formats temperature in Celsius', () => {
    expect(formatTemperature(20, 'metric')).toBe('20.0°C');
  });

  it('converts Celsius to Fahrenheit', () => {
    expect(formatTemperature(20, 'imperial')).toBe('68.0°F');
  });

  it('formats negative temperatures', () => {
    expect(formatTemperature(-10, 'metric')).toBe('-10.0°C');
  });

  it('formats zero temperature', () => {
    expect(formatTemperature(0, 'metric')).toBe('0.0°C');
    expect(formatTemperature(0, 'imperial')).toBe('32.0°F');
  });

  it('rounds temperature to one decimal place', () => {
    expect(formatTemperature(20.567, 'metric')).toBe('20.6°C');
  });
});
