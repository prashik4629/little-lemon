import { useState, useReducer } from 'react';

// Simulated API: fetch available times for a given date
export function fetchAPI(date) {
  const seed = date instanceof Date ? date.getDate() : new Date(date).getDate();
  const allTimes = [
    '17:00', '17:30', '18:00', '18:30',
    '19:00', '19:30', '20:00', '20:30',
    '21:00', '21:30', '22:00'
  ];
  // Pseudo-random selection based on date
  return allTimes.filter((_, i) => (i + seed) % 3 !== 0);
}

// Simulated API: submit a booking
export function submitAPI(formData) {
  // Always returns true for simulation purposes
  return true;
}

// Reducer for managing available times
function timesReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_TIMES':
      return fetchAPI(action.date);
    default:
      return state;
  }
}

export function useBooking() {
  const today = new Date().toISOString().split('T')[0];
  const [availableTimes, dispatch] = useReducer(timesReducer, fetchAPI(new Date()));
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);

  const updateTimes = (date) => {
    dispatch({ type: 'UPDATE_TIMES', date });
  };

  const submitForm = (formData) => {
    const success = submitAPI(formData);
    if (success) {
      setBookingDetails(formData);
      setBookingSubmitted(true);
    }
    return success;
  };

  return {
    availableTimes,
    updateTimes,
    submitForm,
    bookingSubmitted,
    bookingDetails,
    today,
  };
}
