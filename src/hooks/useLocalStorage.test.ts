import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useLocalStorage } from './useLocalStorage';
describe('useLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('returns initial value when storage is empty', () => {
    const { result } = renderHook(() => useLocalStorage('test', 0));

    expect(result.current[0]).toBe(0);
  });
  it('reads saved value from localStorage', () => {
    localStorage.setItem('test', JSON.stringify(25));

    const { result } = renderHook(() => useLocalStorage('test', 0));

    expect(result.current[0]).toBe(25);
  });

  it('updates state and localStorage', () => {
    const { result } = renderHook(() => useLocalStorage('test', 0));

    act(() => {
      result.current[1](10);
    });

    expect(result.current[0]).toBe(10);
    expect(localStorage.getItem('test')).toBe('10');
  });

  it('returns initial value when JSON is invalid', () => {
    localStorage.setItem('test', 'invalid-json');

    const { result } = renderHook(() => useLocalStorage('test', 0));

    expect(result.current[0]).toBe(0);
  });
});
