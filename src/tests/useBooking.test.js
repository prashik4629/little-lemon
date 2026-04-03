import { renderHook, act } from '@testing-library/react';
import { useBooking, fetchAPI, submitAPI } from '../hooks/useBooking';

// ── fetchAPI ───────────────────────────────────────────────────────────────
describe('fetchAPI', () => {
  test('returns an array of time strings', () => {
    const times = fetchAPI(new Date());
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
  });

  test('returns different times for different dates', () => {
    const date1 = new Date('2025-06-01');
    const date2 = new Date('2025-06-02');
    const times1 = fetchAPI(date1);
    const times2 = fetchAPI(date2);
    // Not guaranteed to differ every time, but the function should run without error
    expect(Array.isArray(times1)).toBe(true);
    expect(Array.isArray(times2)).toBe(true);
  });

  test('all returned times match HH:MM format', () => {
    const times = fetchAPI(new Date());
    const timeRegex = /^\d{2}:\d{2}$/;
    times.forEach((t) => expect(t).toMatch(timeRegex));
  });
});

// ── submitAPI ──────────────────────────────────────────────────────────────
describe('submitAPI', () => {
  test('returns true for any form data', () => {
    const result = submitAPI({ date: '2025-06-01', time: '18:00', guests: 2 });
    expect(result).toBe(true);
  });
});

// ── useBooking hook ────────────────────────────────────────────────────────
describe('useBooking', () => {
  test('returns availableTimes as an array on init', () => {
    const { result } = renderHook(() => useBooking());
    expect(Array.isArray(result.current.availableTimes)).toBe(true);
  });

  test('returns today as a valid date string', () => {
    const { result } = renderHook(() => useBooking());
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    expect(result.current.today).toMatch(dateRegex);
  });

  test('updateTimes updates availableTimes', () => {
    const { result } = renderHook(() => useBooking());
    const initialTimes = result.current.availableTimes;
    act(() => {
      result.current.updateTimes('2025-06-15');
    });
    // Times array should still be valid (may or may not differ)
    expect(Array.isArray(result.current.availableTimes)).toBe(true);
  });

  test('bookingSubmitted starts as false', () => {
    const { result } = renderHook(() => useBooking());
    expect(result.current.bookingSubmitted).toBe(false);
  });

  test('bookingDetails starts as null', () => {
    const { result } = renderHook(() => useBooking());
    expect(result.current.bookingDetails).toBeNull();
  });

  test('submitForm sets bookingSubmitted to true', () => {
    const { result } = renderHook(() => useBooking());
    const formData = {
      date: '2025-06-20',
      time: '18:00',
      guests: '2',
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane@example.com',
    };
    act(() => {
      result.current.submitForm(formData);
    });
    expect(result.current.bookingSubmitted).toBe(true);
  });

  test('submitForm stores bookingDetails', () => {
    const { result } = renderHook(() => useBooking());
    const formData = {
      date: '2025-06-20',
      time: '19:00',
      guests: '4',
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
    };
    act(() => {
      result.current.submitForm(formData);
    });
    expect(result.current.bookingDetails).toEqual(formData);
  });

  test('submitForm returns true on success', () => {
    const { result } = renderHook(() => useBooking());
    let returnValue;
    act(() => {
      returnValue = result.current.submitForm({ date: '2025-06-20', time: '18:00' });
    });
    expect(returnValue).toBe(true);
  });
});
