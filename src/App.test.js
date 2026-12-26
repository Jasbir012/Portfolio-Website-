import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('shows my current studies and recent projects', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /hi, i’m jasbir singh/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /m.sc. artificial intelligence and cybersecurity/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /titanic exploratory data analysis/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /employee data preprocessing/i })).toBeInTheDocument();
});

test('opens and closes the mobile navigation', () => {
  render(<App />);
  const button = screen.getByRole('button', { name: 'Open menu' });
  fireEvent.click(button);
  expect(button).toHaveAttribute('aria-expanded', 'true');
  fireEvent.click(screen.getByRole('button', { name: 'Close menu' }));
  expect(button).toHaveAttribute('aria-expanded', 'false');
});

test('contact form has labelled required fields', () => {
  render(<App />);
  expect(screen.getByLabelText('Name')).toBeRequired();
  expect(screen.getByLabelText('Email')).toBeRequired();
  expect(screen.getByLabelText('Message')).toBeRequired();
});
