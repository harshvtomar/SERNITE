import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';

import Footer from '../components/Footer';
import GoogleAuthButton from '../components/GoogleAuthButton';
import ContactPage from '../pages/ContactPage';
import RequestQuotePage from '../pages/RequestQuotePage';
import CaseStudyDetailPage from '../pages/CaseStudyDetailPage';
import TestimonialsPage from '../pages/TestimonialsPage';
import { AuthProvider } from '../context/AuthContext';
import { api } from '../services/api';

vi.mock('../services/api', () => ({
  getToken: vi.fn(() => null),
  api: {
    getProfile: vi.fn(() => Promise.reject(new Error('unauth'))),
    getAdminMe: vi.fn(() => Promise.reject(new Error('unauth'))),
    submitContact: vi.fn(),
    submitInquiry: vi.fn(),
    getProjectBySlug: vi.fn(),
    getTestimonials: vi.fn(),
  },
}));

function renderWithProviders(ui, { route = '/' } = {}) {
  return render(
    <AuthProvider>
      <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
    </AuthProvider>
  );
}

describe('SERNITE Frontend Critical Component & Workflow Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('Footer renders clickable mailto link and omits generic placeholder social URLs', () => {
    renderWithProviders(<Footer />);
    const emailLink = screen.getByRole('link', { name: /hello@sernite\.com/i });
    expect(emailLink).toHaveAttribute('href', 'mailto:hello@sernite.com');

    const allLinks = screen.getAllByRole('link').map((el) => el.getAttribute('href') || '');
    expect(allLinks).not.toContain('https://linkedin.com');
    expect(allLinks).not.toContain('https://github.com');
    expect(allLinks).not.toContain('https://x.com');
  });

  it('GoogleAuthButton fails gracefully without crashing when VITE_GOOGLE_CLIENT_ID is unset', () => {
    const { container } = render(<GoogleAuthButton onCredential={vi.fn()} onError={vi.fn()} />);
    expect(container).toBeTruthy();
  });

  it('ContactPage validates required fields and shows alert on invalid input', async () => {
    renderWithProviders(<ContactPage />, { route: '/contact' });
    fireEvent.click(screen.getByRole('button', { name: /submit inquiry/i }));
    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/full name/i);
    expect(api.submitContact).not.toHaveBeenCalled();
  });

  it('ContactPage only shows success after backend confirms persisted contact record', async () => {
    api.submitContact.mockResolvedValueOnce({
      success: true,
      message: 'Your message has been saved.',
      contact: { _id: '65f000000000000000000001' },
    });

    renderWithProviders(<ContactPage />, { route: '/contact' });
    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'Harsh Tomar' } });
    fireEvent.change(screen.getByLabelText(/work email/i), { target: { value: 'harsh@example.com' } });
    fireEvent.change(screen.getByLabelText(/subject/i), { target: { value: 'Architecture Inquiry' } });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: 'We want to discuss a React and Node.js web application build.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /submit inquiry/i }));

    const status = await screen.findByRole('status');
    expect(status).toHaveTextContent(/saved/i);
    expect(api.submitContact).toHaveBeenCalledTimes(1);
  });

  it('ContactPage shows error if backend fails or does not confirm persistence', async () => {
    api.submitContact.mockRejectedValueOnce(new Error('Database unavailable'));

    renderWithProviders(<ContactPage />, { route: '/contact' });
    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'Harsh Tomar' } });
    fireEvent.change(screen.getByLabelText(/work email/i), { target: { value: 'harsh@example.com' } });
    fireEvent.change(screen.getByLabelText(/subject/i), { target: { value: 'Outage test' } });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: 'Testing backend outage handling cleanly on the contact page.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /submit inquiry/i }));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/database unavailable/i);
  });

  it('RequestQuotePage interactive estimator recalculates and applies estimate to form', async () => {
    renderWithProviders(<RequestQuotePage />, { route: '/request-quote' });

    const tierSelect = screen.getByLabelText(/complexity tier/i);
    fireEvent.change(tierSelect, { target: { value: 'Enterprise' } });

    const applyBtn = screen.getByRole('button', { name: /apply estimate to form/i });
    fireEvent.click(applyBtn);

    const reqTextarea = screen.getByLabelText(/specific technical/i);
    expect(reqTextarea.value).toMatch(/Estimated tier: Enterprise/i);
  });

  it('CaseStudyDetailPage renders individual project with Illustrative Portfolio label', async () => {
    api.getProjectBySlug.mockResolvedValueOnce({
      success: true,
      project: {
        _id: 'p1',
        slug: 'finpulse-treasury-analytics',
        title: 'FinPulse Real-Time Treasury & Analytics Platform',
        category: 'Web Development',
        industry: 'FinTech & Banking',
        status: 'Illustrative Demo',
        isIllustrative: true,
        summary: 'Reference architecture for a multi-currency treasury dashboard.',
        challenge: 'Fragmented spreadsheet workflows.',
        solution: 'React + Node.js + MongoDB architecture.',
        deliverables: ['Responsive React Portal'],
        outcomes: ['Consolidates multi-account reporting'],
        technologies: ['React.js', 'Node.js', 'MongoDB'],
        relatedServiceSlug: 'web-development',
      },
    });

    renderWithProviders(
      <Routes>
        <Route path="/case-studies/:slug" element={<CaseStudyDetailPage />} />
      </Routes>,
      { route: '/case-studies/finpulse-treasury-analytics' }
    );

    expect(await screen.findByRole('heading', { name: /FinPulse Real-Time Treasury/i })).toBeInTheDocument();
    expect(screen.getAllByText(/Illustrative Project — Demonstration Portfolio/i).length).toBeGreaterThan(0);
    expect(screen.getByText('React.js')).toBeInTheDocument();
  });

  it('CaseStudyDetailPage shows 404 state for missing slug', async () => {
    const err = new Error('Project not found.');
    err.status = 404;
    api.getProjectBySlug.mockRejectedValueOnce(err);

    renderWithProviders(
      <Routes>
        <Route path="/case-studies/:slug" element={<CaseStudyDetailPage />} />
      </Routes>,
      { route: '/case-studies/does-not-exist' }
    );

    expect(await screen.findByRole('heading', { name: /Case Study Not Found/i })).toBeInTheDocument();
  });

  it('TestimonialsPage excludes synthetic organizations and shows honest empty state', async () => {
    api.getTestimonials.mockResolvedValueOnce({
      success: true,
      testimonials: [
        {
          _id: 't1',
          clientName: 'Synthetic Person',
          role: 'VP',
          company: 'Meridian Capital Group',
          quote: 'Synthetic quote',
          approved: true,
        },
      ],
    });

    renderWithProviders(<TestimonialsPage />, { route: '/testimonials' });
    expect(await screen.findByRole('heading', { name: /Verified Client Testimonials Coming Soon/i })).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByText(/Meridian Capital Group/i)).not.toBeInTheDocument();
    });
  });
});
