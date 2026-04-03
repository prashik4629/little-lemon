/**
 * Validates the booking form data
 * @param {Object} formData - The form data to validate
 * @returns {Object} - Object with isValid boolean and errors object
 */
export function validateBookingForm(formData) {
  const errors = {};
  const today = new Date().toISOString().split('T')[0];

  // Date validation
  if (!formData.date) {
    errors.date = 'Please select a date.';
  } else if (formData.date < today) {
    errors.date = 'Please select a future date.';
  }

  // Time validation
  if (!formData.time) {
    errors.time = 'Please select a time.';
  }

  // Guests validation
  const guests = parseInt(formData.guests, 10);
  if (!formData.guests) {
    errors.guests = 'Please enter the number of guests.';
  } else if (isNaN(guests) || guests < 1) {
    errors.guests = 'At least 1 guest is required.';
  } else if (guests > 10) {
    errors.guests = 'Maximum 10 guests per booking. Please call us for larger groups.';
  }

  // Occasion validation (optional field — no error needed)

  // First name validation
  if (!formData.firstName || formData.firstName.trim().length < 2) {
    errors.firstName = 'Please enter your first name (at least 2 characters).';
  }

  // Last name validation
  if (!formData.lastName || formData.lastName.trim().length < 2) {
    errors.lastName = 'Please enter your last name (at least 2 characters).';
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formData.email) {
    errors.email = 'Please enter your email address.';
  } else if (!emailRegex.test(formData.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  // Phone validation (optional but must be valid if provided)
  if (formData.phone) {
    const phoneRegex = /^[+]?[\d\s\-().]{7,15}$/;
    if (!phoneRegex.test(formData.phone)) {
      errors.phone = 'Please enter a valid phone number.';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
