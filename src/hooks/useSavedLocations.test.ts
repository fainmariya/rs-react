import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { useSavedLocations } from './useSavedLocations';
import { getWeather } from '../api/weatherApi';
import type { SavedLocation } from '../types/weather';

vi.mock('../api/weatherApi');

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

const updatedWeather = {
  tempC: 25,
  code: 1,
  fetchedAt: 2000,
};

describe('useSavedLocations', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.resetAllMocks();
  });

  it('starts with an empty list', () => {
    const { result } = renderHook(() => useSavedLocations());

    expect(result.current.savedLocations).toEqual([]);
  });

  it('adds a location', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.addLocation(location);
    });

    expect(result.current.savedLocations).toEqual([location]);
  });

  it('prevents duplicate locations', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.addLocation(location);
      result.current.addLocation(location);
    });

    expect(result.current.savedLocations).toHaveLength(1);
  });

  it('removes a location', () => {
    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.addLocation(location);
      result.current.handleRemoveLocation('1');
    });

    expect(result.current.savedLocations).toEqual([]);
  });

  it('refreshes weather successfully', async () => {
    vi.mocked(getWeather).mockResolvedValue(updatedWeather);

    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.addLocation(location);
      result.current.handleRefreshLocation('1');
    });

    await waitFor(() => {
      expect(result.current.savedLocations[0].status).toBe('success');
    });

    expect(result.current.savedLocations[0].weather).toEqual(updatedWeather);

    expect(getWeather).toHaveBeenCalledTimes(1);
  });

  it('refreshes only the selected location', async () => {
    vi.mocked(getWeather).mockResolvedValue(updatedWeather);

    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.addLocation(location);
      result.current.addLocation({
        ...location,
        id: '2',
        name: 'London',
      });

      result.current.handleRefreshLocation('1');
    });

    await waitFor(() => {
      expect(result.current.savedLocations[0].weather).toEqual(updatedWeather);
    });

    expect(result.current.savedLocations[1].weather).toEqual(location.weather);
  });

  it('handles refresh errors', async () => {
    vi.mocked(getWeather).mockRejectedValue(new Error('Failed to fetch weather'));

    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.addLocation(location);
      result.current.handleRefreshLocation('1');
    });

    await waitFor(() => {
      expect(result.current.savedLocations[0].status).toBe('error');
    });

    expect(result.current.savedLocations[0].error).toBe('Failed to fetch weather');
  });

  it('handles unknown errors', async () => {
    vi.mocked(getWeather).mockRejectedValue('Unknown error');

    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.addLocation(location);
      result.current.handleRefreshLocation('1');
    });

    await waitFor(() => {
      expect(result.current.savedLocations[0].error).toBe('Something went wrong');
    });
  });

  it('aborts a request when a location is removed', () => {
    vi.mocked(getWeather).mockImplementation(() => new Promise(() => {}));

    const { result } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.addLocation(location);
      result.current.handleRefreshLocation('1');
    });

    const signal = vi.mocked(getWeather).mock.calls[0][3];

    expect(signal?.aborted).toBe(false);

    act(() => {
      result.current.handleRemoveLocation('1');
    });

    expect(signal?.aborted).toBe(true);
    expect(result.current.savedLocations).toEqual([]);
  });

  it('aborts active requests on unmount', () => {
    vi.mocked(getWeather).mockImplementation(() => new Promise(() => {}));

    const { result, unmount } = renderHook(() => useSavedLocations());

    act(() => {
      result.current.addLocation(location);
      result.current.handleRefreshLocation('1');
    });

    const signal = vi.mocked(getWeather).mock.calls[0][3];

    unmount();

    expect(signal?.aborted).toBe(true);
  });
});
