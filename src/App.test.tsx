import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

function renderAt(path: string) {
  window.history.pushState({}, '', path);
  render(<App />);
}

test('shows Home at /', () => {
  renderAt('/');
  expect(
    screen.getByRole('heading', { name: 'Food Delivery System' })
  ).toBeInTheDocument();
});

test('shows Not Found for an unknown URL', () => {
  renderAt('/no-such-page');
  expect(
    screen.getByRole('heading', { name: 'Page Not Found' })
  ).toBeInTheDocument();
});
