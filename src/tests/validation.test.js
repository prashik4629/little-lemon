import { validateBookingForm } from '../utils/validation';

const today = new Date().toISOString().split('T')[0];
const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

const validForm = {
  date: tomorrow,
  time: '18:00',
  guests: '2',
  occasion: 'Birthday',
  firstName: 'Jane',
  lastName: 'Smith',
  email: 'jane@example.com',
  phone: '',
  specialRequests: '',
};

describe('validateBookingForm', () => {

  test('returns isValid true for a complete valid form', () => {
    const { isValid, errors } = validateBookingForm(validForm);
    expect(isValid).toBe(true);
    expect(errors).toEqual({});
  });

  // Date
  test('returns error if date is missing', () => {
    const { isValid, errors } = validateBookingForm({ ...validForm, date: '' });
    expect(isValid).toBe(false);
    expect(errors.date).toBeDefined();
  });

  test('returns error if date is in the past', () => {
    const { isValid, errors } = validateBookingForm({ ...validForm, date: '2000-01-01' });
    expect(isValid).toBe(false);
    expect(errors.date).toMatch(/future/i);
  });

  // Time
  test('returns error if time is missing', () => {
    const { isValid, errors } = validateBookingForm({ ...validForm, time: '' });
    expect(isValid).toBe(false);
    expect(errors.time).toBeDefined();
  });

  // Guests
  test('returns error if guests is missing', () => {
    const { isValid, errors } = validateBookingForm({ ...validForm, guests: '' });
    expect(isValid).toBe(false);
    expect(errors.guests).toBeDefined();
  });

  test('returns error if guests is 0', () => {
    const { isValid, errors } = validateBookingForm({ ...validForm, guests: '0' });
    expect(isValid).toBe(false);
    expect(errors.guests).toMatch(/at least 1/i);
  });

  test('returns error if guests exceeds 10', () => {
    const { isValid, errors } = validateBookingForm({ ...validForm, guests: '11' });
    expect(isValid).toBe(false);
    expect(errors.guests).toMatch(/maximum 10/i);
  });

  test('accepts guests between 1 and 10', () => {
    for (let g = 1; g <= 10; g++) {
      const { isValid } = validateBookingForm({ ...validForm, guests: String(g) });
      expect(isValid).toBe(true);
    }
  });

  // First Name
  test('returns error if firstName is too short', () => {
    const { isValid, errors } = validateBookingForm({ ...validForm, firstName: 'A' });
    expect(isValid).toBe(false);
    expect(errors.firstName).toBeDefined();
  });

  test('returns error if firstName is missing', () => {
    const { isValid, errors } = validateBookingForm({ ...validForm, firstName: '' });
    expect(isValid).toBe(false);
    expect(errors.firstName).toBeDefined();
  });

  // Last Name
  test('returns error if lastName is missing', () => {
    const { isValid, errors } = validateBookingForm({ ...validForm, lastName: '' });
    expect(isValid).toBe(false);
    expect(errors.lastName).toBeDefined();
  });

  // Email
  test('returns error if email is missing', () => {
    const { isValid, errors } = validateBookingForm({ ...validForm, email: '' });
    expect(isValid).toBe(false);
    expect(errors.email).toBeDefined();
  });

  test('returns error for invalid email format', () => {
    const invalidEmails = ['notanemail', 'missing@', '@nodomain.com', 'no spaces@email.com'];
    invalidEmails.forEach((email) => {
      const { isValid, errors } = validateBookingForm({ ...validForm, email });
      expect(isValid).toBe(false);
      expect(errors.email).toBeDefined();
    });
  });

  test('accepts valid email formats', () => {
    const validEmails = ['user@example.com', 'user+tag@domain.co.uk', 'test.email@sub.domain.org'];
    validEmails.forEach((email) => {
      const { isValid } = validateBookingForm({ ...validForm, email });
      expect(isValid).toBe(true);
    });
  });

  // Phone (optional)
  test('passes validation if phone is empty', () => {
    const { isValid } = validateBookingForm({ ...validForm, phone: '' });
    expect(isValid).toBe(true);
  });

  test('returns error for invalid phone format', () => {
    const { isValid, errors } = validateBookingForm({ ...validForm, phone: '123' });
    expect(isValid).toBe(false);
    expect(errors.phone).toBeDefined();
  });

  test('accepts valid phone formats', () => {
    const validPhones = ['(312) 555-0123', '+1 312 555 0123', '3125550123'];
    validPhones.forEach((phone) => {
      const { isValid } = validateBookingForm({ ...validForm, phone });
      expect(isValid).toBe(true);
    });
  });

  // Occasion (optional)
  test('passes validation with no occasion selected', () => {
    const { isValid } = validateBookingForm({ ...validForm, occasion: '' });
    expect(isValid).toBe(true);
  });
});
