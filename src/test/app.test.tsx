import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AuthProvider } from '../context/AuthContext';
import { AppRoutes } from '../App';

function renderAt(path: string) {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </AuthProvider>
  );
}

describe('Everyday English Application Routes', () => {
  it('renders the Home page with Start Learning CTA and Word of the Day', async () => {
    renderAt('/');
    expect(screen.getByRole('heading', { name: /Clear, practical English/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Start Learning/i })).toHaveAttribute('href', '/learn');
    await waitFor(() => {
      expect(screen.getByText('Reliable')).toBeInTheDocument();
    });
  });

  it('filters lessons on the Learn English page', async () => {
    renderAt('/learn');

    await waitFor(() => {
      expect(screen.getByText(/Parts of Speech/i)).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText(/Filter lessons by topic/i);
    fireEvent.change(searchInput, { target: { value: 'Conditionals' } });

    expect(screen.getByText(/Conditionals: Zero, First, Second/i)).toBeInTheDocument();
    expect(screen.queryByText(/Parts of Speech/i)).not.toBeInTheDocument();
  });

  it('searches vocabulary and displays pronunciation and usage', async () => {
    renderAt('/vocabulary');

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Clarify' })).toBeInTheDocument();
    });

    const search = screen.getByPlaceholderText(/Search by word, meaning/i);
    fireEvent.change(search, { target: { value: 'Itinerary' } });

    expect(screen.getByRole('heading', { name: 'Itinerary' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Borrow' })).not.toBeInTheDocument();
  });

  it('renders a grammar lesson with explanation, rules, examples, mistakes, and interactive check', async () => {
    renderAt('/lessons/articles-a-an-the');

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /Articles: Using A, An, The/i })).toBeInTheDocument();
    });

    expect(screen.getByText('Simple Explanation')).toBeInTheDocument();
    expect(screen.getByText('Key Rules to Remember')).toBeInTheDocument();
    expect(screen.getByText('Common Mistakes & Fixes')).toBeInTheDocument();

    const choiceBtn = screen.getByRole('button', { name: 'an / a' });
    fireEvent.click(choiceBtn);
    fireEvent.click(screen.getByRole('button', { name: /Finish & Calculate Score/i }));

    expect(screen.getByText(/1 \/ 1 \(100%\)/i)).toBeInTheDocument();
  });

  it('renders Daily Learning and reveals the daily challenge answer', async () => {
    renderAt('/daily');

    await waitFor(() => {
      expect(screen.getByText(/Today’s English Practice/i)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /Check Suggested Answer/i }));
    expect(screen.getByText(/He said that he would arrive at 9 o’clock/i)).toBeInTheDocument();
  });

  it('blocks ordinary visitors from the Admin panel', async () => {
    renderAt('/admin');
    await waitFor(() => {
      expect(screen.getByText(/Administrator Access Required/i)).toBeInTheDocument();
    });
  });

  it('renders the custom 404 page on unknown routes', () => {
    renderAt('/non-existent-page-xyz');
    expect(screen.getByRole('heading', { name: /Page Not Found/i })).toBeInTheDocument();
  });
});
