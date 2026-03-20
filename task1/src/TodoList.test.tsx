import { render, screen, fireEvent } from '@testing-library/react';
import TodoList from './TodoList';

describe('TodoList component', () => {
  test('renders title, input, and add button', () => {
    render(<TodoList />);

    expect(screen.getByText('Todo List')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter Task')).toBeInTheDocument();
    expect(screen.getByText('Add')).toBeInTheDocument();
  });

  test('adds a new todo item', () => {
    render(<TodoList />);

    const input = screen.getByPlaceholderText('Enter Task');
    const addButton = screen.getByText('Add');

    fireEvent.change(input, { target: { value: 'Buy milk' } });
    fireEvent.click(addButton);

    expect(screen.getByText('Buy milk')).toBeInTheDocument();
  });

  test('clears input after adding task', () => {
    render(<TodoList />);

    const input = screen.getByPlaceholderText('Enter Task') as HTMLInputElement;
    const addButton = screen.getByText('Add');

    fireEvent.change(input, { target: { value: 'Study React' } });
    fireEvent.click(addButton);

    expect(input.value).toBe('');
  });

  test('does not add empty task', () => {
    render(<TodoList />);

    const addButton = screen.getByText('Add');
    fireEvent.click(addButton);

    expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
  });

  test('deletes a todo item', () => {
    render(<TodoList />);

    const input = screen.getByPlaceholderText('Enter Task');
    const addButton = screen.getByText('Add');

    fireEvent.change(input, { target: { value: 'Buy milk' } });
    fireEvent.click(addButton);

    const deleteButton = screen.getByText('Delete');
    fireEvent.click(deleteButton);

    expect(screen.queryByText('Buy milk')).not.toBeInTheDocument();
  });
});