import type { TodoTypes } from '../todo';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Transform MongoDB document to TodoTypes format
const transformTodo = (todo: any): TodoTypes => {
  return {
    id: todo._id || todo.id,
    title: todo.title,
    completed: todo.completed || false,
  };
};

// Fetch all todos
export const fetchTodos = async (): Promise<TodoTypes[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/todos`);
    if (!response.ok) {
      throw new Error('Failed to fetch todos');
    }
    const data = await response.json();
    return data.map(transformTodo);
  } catch (error) {
    console.error('Error fetching todos:', error);
    throw error;
  }
};

// Create a new todo
export const createTodo = async (title: string): Promise<TodoTypes> => {
  try {
    const response = await fetch(`${API_BASE_URL}/todos`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title, completed: false }),
    });
    if (!response.ok) {
      throw new Error('Failed to create todo');
    }
    const data = await response.json();
    return transformTodo(data);
  } catch (error) {
    console.error('Error creating todo:', error);
    throw error;
  }
};

// Update a todo
export const updateTodo = async (todo: TodoTypes): Promise<TodoTypes> => {
  try {
    const response = await fetch(`${API_BASE_URL}/todos/${todo.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: todo.title,
        completed: todo.completed,
      }),
    });
    if (!response.ok) {
      throw new Error('Failed to update todo');
    }
    const data = await response.json();
    return transformTodo(data);
  } catch (error) {
    console.error('Error updating todo:', error);
    throw error;
  }
};

// Delete a todo
export const deleteTodo = async (id: string): Promise<void> => {
  try {
    const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete todo');
    }
  } catch (error) {
    console.error('Error deleting todo:', error);
    throw error;
  }
};

// Toggle todo completion
export const toggleTodo = async (todo: TodoTypes): Promise<TodoTypes> => {
  return updateTodo({
    ...todo,
    completed: !todo.completed,
  });
};

