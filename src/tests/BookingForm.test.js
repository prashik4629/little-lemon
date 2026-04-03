import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import BookingForm from '../components/BookingForm';

const mockAvailableTimes = ['17:00', '18:00', '19:00', '20:00'];
const today = new Date().toISOString().split('T')[0];
const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

const defaultProps = {
  availableTimes: mockAvailableTimes,
  onDateChange: jest.fn(),
  onSubmit: jest.fn(),
  today,
};

const renderForm = (props = {}) =>
  render(
    <MemoryRouter>
      <BookingForm {...defaultProps} {...props} />
    </MemoryRouter>
  );

// ── Rendering ──────────────────────────────────────────────────────────────
describe('BookingForm – Rendering', () => {
  test('renders the reservation form', () => {
    renderForm();
    expect(screen.getByRole('form', { name: /table reservation form/i })).toBeInTheDocument();
  });

  test('renders date, time, guests, and occasion fields', () => {
    renderForm();
    expect(screen.getByLabelText(/date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/occasion/i)).toBeInTheDocument();
  });

  test('renders personal detail fields', () => {
    renderForm();
    expect(screen.getByLabelText(/first name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/last name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/phone number/i)).toBeInTheDocument();
  });

  test('renders the submit button', () => {
    renderForm();
    expect(screen.getByRole('button', { name: /confirm reservation/i })).toBeInTheDocument();
  });

  test('renders all available time options', () => {
    renderForm();
    mockAvailableTimes.forEach((time) => {
      expect(screen.getByRole('option', { name: time })).toBeInTheDocument();
    });
  });
});

// ── Validation ─────────────────────────────────────────────────────────────
describe('BookingForm – Validation', () => {
  test('shows errors when submitting an empty form', async () => {
    renderForm();
    const emptyForm = render(
      <MemoryRouter>
        <BookingForm
          availableTimes={mockAvailableTimes}
          onDateChange={jest.fn()}
          onSubmit={jest.fn()}
          today={today}
        />
      </MemoryRouter>
    );
    // Clear guests default value
    const guestsInput = emptyForm.getByLabelText(/number of guests/i);
    fireEvent.change(guestsInput, { target: { value: '' } });

    fireEvent.click(emptyForm.getByRole('button', { name: /confirm reservation/i }));

    await waitFor(() => {
      expect(emptyForm.getByText(/please select a time/i)).toBeInTheDocument();
    });
  });

  test('shows error for invalid email', async () => {
    renderForm();
    const emailInput = screen.getByLabelText(/email address/i);
    fireEvent.change(emailInput, { target: { value: 'not-an-email' } });
    fireEvent.blur(emailInput);
    await waitFor(() => {
      expect(screen.getByText(/valid email/i)).toBeInTheDocument();
    });
  });

  test('shows error when guests exceed 10', async () => {
    renderForm();
    const guestsInput = screen.getByLabelText(/number of guests/i);
    fireEvent.change(guestsInput, { target: { value: '15' } });
    fireEvent.blur(guestsInput);
    await waitFor(() => {
      expect(screen.getByText(/maximum 10 guests/i)).toBeInTheDocument();
    });
  });

  test('shows error when first name is too short', async () => {
    renderForm();
    const firstNameInput = screen.getByLabelText(/first name/i);
    fireEvent.change(firstNameInput, { target: { value: 'A' } });
    fireEvent.blur(firstNameInput);
    await waitFor(() => {
      expect(screen.getByText(/at least 2 characters/i)).toBeInTheDocument();
    });
  });

  test('clears error when valid value is entered', async () => {
    renderForm();
    const emailInput = screen.getByLabelText(/email address/i);
    fireEvent.change(emailInput, { target: { value: 'bad' } });
    fireEvent.blur(emailInput);
    await waitFor(() => expect(screen.getByText(/valid email/i)).toBeInTheDocument());

    fireEvent.change(emailInput, { target: { value: 'good@email.com' } });
    await waitFor(() => expect(screen.queryByText(/valid email/i)).not.toBeInTheDocument());
  });
});

// ── Interaction ────────────────────────────────────────────────────────────
describe('BookingForm – Interaction', () => {
  test('calls onDateChange when date changes', () => {
    const onDateChange = jest.fn();
    renderForm({ onDateChange });
    const dateInput = screen.getByLabelText(/date/i);
    fireEvent.change(dateInput, { target: { value: tomorrow } });
    expect(onDateChange).toHaveBeenCalledWith(tomorrow);
  });

  test('does not call onSubmit when form is invalid', async () => {
    const onSubmit = jest.fn();
    renderForm({ onSubmit });
    fireEvent.click(screen.getByRole('button', { name: /confirm reservation/i }));
    await waitFor(() => expect(onSubmit).not.toHaveBeenCalled());
  });

  test('calls onSubmit with correct data when form is valid', async () => {
    const onSubmit = jest.fn();
    renderForm({ onSubmit });

    fireEvent.change(screen.getByLabelText(/date/i), { target: { value: tomorrow } });
    fireEvent.change(screen.getByLabelText(/time/i), { target: { value: '18:00' } });
    fireEvent.change(screen.getByLabelText(/number of guests/i), { target: { value: '2' } });
    fireEvent.change(screen.getByLabelText(/first name/i), { target: { value: 'Jane' } });
    fireEvent.change(screen.getByLabelText(/last name/i), { target: { value: 'Smith' } });
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'jane@test.com' } });

    fireEvent.click(screen.getByRole('button', { name: /confirm reservation/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          date: tomorrow,
          time: '18:00',
          guests: '2',
          firstName: 'Jane',
          lastName: 'Smith',
          email: 'jane@test.com',
        })
      );
    });
  });
});

// ── Accessibility ──────────────────────────────────────────────────────────
describe('BookingForm – Accessibility', () => {
  test('all inputs have associated labels', () => {
    renderForm();
    expect(screen.getByLabelText(/date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/first name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/last name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
  });

  test('error messages have role="alert"', async () => {
    renderForm();
    const emailInput = screen.getByLabelText(/email address/i);
    fireEvent.change(emailInput, { target: { value: 'bad' } });
    fireEvent.blur(emailInput);
    await waitFor(() => {
      const alert = screen.getByRole('alert');
      expect(alert).toBeInTheDocument();
    });
  });

  test('invalid fields have aria-invalid="true"', async () => {
    renderForm();
    const emailInput = screen.getByLabelText(/email address/i);
    fireEvent.change(emailInput, { target: { value: 'bad' } });
    fireEvent.blur(emailInput);
    await waitFor(() => {
      expect(emailInput).toHaveAttribute('aria-invalid', 'true');
    });
  });

  test('submit button has accessible aria-label', () => {
    renderForm();
    expect(
      screen.getByRole('button', { name: /submit table reservation/i })
    ).toBeInTheDocument();
  });
});
