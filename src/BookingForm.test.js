import { fireEvent, render, screen } from '@testing-library/react';
import BookingForm from './BookingForm';

test('renders all static text labels and button in BookingForm', () => {
  render(<BookingForm />);
  
  // Check labels
  expect(screen.getByText('Choose date')).toBeInTheDocument();
  expect(screen.getByText('Choose time')).toBeInTheDocument();
  expect(screen.getByText('Number of guests')).toBeInTheDocument();
  expect(screen.getByText('Occasion')).toBeInTheDocument();
  
  // Check select default option
  expect(screen.getByText('Select a time')).toBeInTheDocument();
  
  // Check submit button text
  expect(screen.getByDisplayValue('Make Your reservation')).toBeInTheDocument();
});

test('changes the submit button to Submitted after a valid booking is submitted', () => {
  render(<BookingForm />);

  fireEvent.change(screen.getByLabelText('Choose date'), {
    target: { value: '2026-11-20' },
  });
  fireEvent.change(screen.getByLabelText('Choose time'), {
    target: { value: '6:00pm' },
  });

  fireEvent.submit(screen.getByRole('button', { name: 'Make Your reservation' }).form);

  expect(screen.getByDisplayValue('Submitted')).toBeInTheDocument();
});