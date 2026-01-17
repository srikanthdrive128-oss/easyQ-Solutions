import { render, screen } from '@testing-library/react';
import App from '../App';

test('renders Task Manager title', () => {
  render(<App />);
  const title = screen.getByText(/task manager/i);
  expect(title).toBeInTheDocument();
});
