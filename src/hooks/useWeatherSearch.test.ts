import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useWeatherSearch } from './useWeatherSearch';
import { getCityCoordinates, getWeather } from '../api/weatherApi';

vi.mock('../api/weatherApi');

const city = {
  id: 1,
  name: 'Haifa',
  latitude: 32.8,
  longitude: 34.9,
};

const weather = {
  tempC: 20,
  code: 0,
  fetchedAt: 1000,
};

const request = {
  city: 'Haifa',
  units: 'metric' as const,
};

describe('useWeatherSearch', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('returns idle status without a search request', () => {
    const { result } = renderHook(() => useWeatherSearch(null));

    expect(result.current.status).toBe('idle');
    expect(result.current.weather).toBeNull();
    expect(getCityCoordinates).not.toHaveBeenCalled();
  });

  it('sets loading status during request', () => {
    vi.mocked(getCityCoordinates).mockImplementation(() => new Promise(() => {}));

    const { result } = renderHook(() => useWeatherSearch(request));

    expect(result.current.status).toBe('loading');
  });

  it('loads city and weather successfully', async () => {
    vi.mocked(getCityCoordinates).mockResolvedValue(city);
    vi.mocked(getWeather).mockResolvedValue(weather);

    const { result } = renderHook(() => useWeatherSearch(request));

    await waitFor(() => {
      expect(result.current.status).toBe('success');
    });

    expect(result.current.foundCity).toEqual(city);
    expect(result.current.weather).toEqual(weather);
    expect(result.current.error).toBe('');
  });

  it('handles city search error', async () => {
    vi.mocked(getCityCoordinates).mockRejectedValue(new Error('City not found'));

    const { result } = renderHook(() => useWeatherSearch(request));

    await waitFor(() => {
      expect(result.current.status).toBe('error');
    });

    expect(result.current.error).toBe('City not found');
  });

  it('handles weather request error', async () => {
    vi.mocked(getCityCoordinates).mockResolvedValue(city);
    vi.mocked(getWeather).mockRejectedValue(new Error('Failed to fetch weather'));

    const { result } = renderHook(() => useWeatherSearch(request));

    await waitFor(() => {
      expect(result.current.status).toBe('error');
    });

    expect(result.current.error).toBe('Failed to fetch weather');
  });

  it('handles unknown errors', async () => {
    vi.mocked(getCityCoordinates).mockRejectedValue('Unknown error');

    const { result } = renderHook(() => useWeatherSearch(request));

    await waitFor(() => {
      expect(result.current.status).toBe('error');
    });

    expect(result.current.error).toBe('Something went wrong');
  });

  it('aborts the request on unmount', () => {
    vi.mocked(getCityCoordinates).mockImplementation(() => new Promise(() => {}));

    const { unmount } = renderHook(() => useWeatherSearch(request));

    const signal = vi.mocked(getCityCoordinates).mock.calls[0][1];

    expect(signal?.aborted).toBe(false);

    unmount();

    expect(signal?.aborted).toBe(true);
  });
});
