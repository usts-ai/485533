import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche le titre principal', () => {
  render(<App />);
  const titleElements = screen.getAllByText(/Franchement Ça Va/i);
  expect(titleElements.length).toBeGreaterThan(0);
});
