import { render, screen, fireEvent } from '@testing-library/react';
import TaskForm from '../components/TaskForm';

test('renders title input and add button', () => {
  render(<TaskForm onAdd={() => {}} />);

  expect(screen.getByLabelText(/title/i)).toBeInTheDocument();
  expect(screen.getByText(/add task/i)).toBeInTheDocument();
});

test('calls onAdd when form is submitted', () => {
  const mockAdd = jest.fn();
  render(<TaskForm onAdd={mockAdd} />);

  fireEvent.change(screen.getByLabelText(/title/i), {
    target: { value: 'Test Task' }
  });

  fireEvent.click(screen.getByText(/add task/i));

  expect(mockAdd).toHaveBeenCalledTimes(1);
});
