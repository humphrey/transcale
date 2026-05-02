import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('renders the visual converter shell', () => {
    render(<App />);

    expect(screen.getByText(/Transcale Visual Converter/)).toBeInTheDocument();
    expect(screen.getByText(/Drag & pinch to zoom/)).toBeInTheDocument();
    expect(screen.getByText('Water freezes')).toBeInTheDocument();
  });
});
