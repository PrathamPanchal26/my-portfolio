import { render, screen, fireEvent, act } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  localStorage.clear();
  window.history.pushState({}, 'Home', '/');
});

test('renders the portfolio home page and interactive DevTerminal', () => {
  render(<App />);
  expect(screen.getByText(/Hi, I'm/i)).toBeInTheDocument();
  expect(screen.getAllByText(/Frontend Developer/i)[0]).toBeInTheDocument();

  const expButton = screen.getByRole('button', { name: 'experience' });
  fireEvent.click(expButton);
  expect(screen.getByText(/1\. Frontend Developer @ Spalon Pro/i)).toBeInTheDocument();
});

test('renders projects including Kanha Construction, Admin Portal, and Spotify Bollywood', () => {
  window.history.pushState({}, 'Projects', '/projects');
  render(<App />);
  expect(screen.getAllByText(/Kanha Construction/i)[0]).toBeInTheDocument();
  expect(screen.getByText(/Kanha Admin Portal/i)).toBeInTheDocument();
  expect(screen.getByText(/Spotify Bollywood/i)).toBeInTheDocument();
});

test('opens ResumeModal and toggles between Visual Resume and ATS Text', () => {
  render(<App />);
  act(() => {
    window.dispatchEvent(new CustomEvent('open-resume-modal'));
  });

  expect(screen.getByRole('dialog', { name: /Professional Resume/i })).toBeInTheDocument();
  expect(screen.getByAltText(/Pratham Panchal — Frontend Developer Resume/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /ATS Text/i }));
  expect(screen.getByText(/Spalon Pro · IT Company/i)).toBeInTheDocument();
  expect(screen.getAllByText(/Gandhinagar University/i)[0]).toBeInTheDocument();
});

test('renders ConsentBanner and saves preferences on Accept All', () => {
  render(<App />);
  const acceptBtn = screen.getByRole('button', { name: /Accept All/i });
  expect(acceptBtn).toBeInTheDocument();

  fireEvent.click(acceptBtn);
  expect(screen.queryByRole('button', { name: /Accept All/i })).not.toBeInTheDocument();
  expect(localStorage.getItem('cookie_consent_preferences')).toContain('"analytics_storage":"granted"');
});

test('renders Contact page with quick topic chips and form', () => {
  window.history.pushState({}, 'Contact', '/contact');
  render(<App />);
  expect(screen.getByRole('heading', { name: /Contact Me/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /Web App Project/i }));
  expect(screen.getByLabelText(/Subject/i)).toHaveValue('New Website / Web App Project');
});
