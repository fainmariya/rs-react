import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { getCityCoordinates, getWeather } from './weatherApi';

const mockFetch = vi.fn();

describe('Weather API', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.stubGlobal('fetch', mockFetch);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns city coordinates', async () => {
    const city = {
      id: 1,
      name: 'Haifa',
      latitude: 32.8,
      longitude: 34.9,
    };

    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ results: [city] }),
    });

    expect(await getCityCoordinates('Haifa')).toEqual(city);
  });

  it('throws an error when city request fails', async () => {
    mockFetch.mockResolvedValue({ ok: false });

    await expect(getCityCoordinates('Haifa')).rejects.toThrow('Failed to fetch city');
  });

  it('throws an error when results are empty', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ results: [] }),
    });

    await expect(getCityCoordinates('Unknown')).rejects.toThrow('City not found');
  });

  it('throws an error when results are missing', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({}),
    });

    await expect(getCityCoordinates('Unknown')).rejects.toThrow('City not found');
  });

  it('returns weather in metric units', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        current: {
          temperature_2m: 20,
          weather_code: 0,
        },
      }),
    });

    const weather = await getWeather(32.8, 34.9, 'metric');

    expect(weather.tempC).toBe(20);
    expect(weather.code).toBe(0);
    expect(weather.fetchedAt).toBeGreaterThan(0);
  });

  it('normalizes Fahrenheit to Celsius', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        current: {
          temperature_2m: 68,
          weather_code: 1,
        },
      }),
    });

    const weather = await getWeather(32.8, 34.9, 'imperial');

    expect(weather.tempC).toBe(20);
    expect(weather.code).toBe(1);
  });

  it('throws an error when weather request fails', async () => {
    mockFetch.mockResolvedValue({ ok: false });

    await expect(getWeather(32.8, 34.9, 'metric')).rejects.toThrow('Failed to fetch weather');
  });

  it('passes AbortSignal to fetch', async () => {
    const controller = new AbortController();

    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        current: {
          temperature_2m: 20,
          weather_code: 0,
        },
      }),
    });

    await getWeather(32.8, 34.9, 'metric', controller.signal);

    expect(mockFetch).toHaveBeenCalledWith(expect.stringContaining('temperature_unit=celsius'), {
      signal: controller.signal,
    });
  });
});
