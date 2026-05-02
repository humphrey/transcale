import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('renders the visual converter shell', () => {
    render(<App />);

    expect(screen.getByText(/Transcale Visual Converter/)).toBeInTheDocument();
    expect(screen.getByText(/Drag & pinch to zoom/)).toBeInTheDocument();
    expect(screen.getByText('Water freezes')).toBeInTheDocument();
    expect(screen.getByLabelText('Focused conversion')).toBeInTheDocument();
  });

  it('switches categories and resets the default units', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Speed' }));
    fireEvent.click(screen.getByRole('button', { name: 'Rich' }));

    expect(screen.getByText(/Transcale Visual Converter · Speed/)).toBeInTheDocument();
    expect(screen.getByLabelText('Left unit')).toHaveValue('miles-per-hour');
    expect(screen.getByLabelText('Right unit')).toHaveValue('kilometers-per-hour');
    expect(screen.getByText('Common US highway speed')).toBeInTheDocument();
  });

  it('can hide landmarks', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Off' }));

    expect(screen.queryByText('Water freezes')).not.toBeInTheDocument();
  });
});
