import { useState, useEffect } from 'react';
import type { TodoTypes } from './todo';
import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';
import { fetchTodos, createTodo, updateTodo, deleteTodo, toggleTodo } from './services/api';
import './App.css';

export default function App() {
  const [todos, setTodos] = useState<TodoTypes[]>([]);
  const [editingTodo, setEditingTodo] = useState<TodoTypes | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch todos on component mount
  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedTodos = await fetchTodos();
      setTodos(fetchedTodos);
    } catch (err) {
      setError('Failed to load todos. Make sure the backend server is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (title: string) => {
    try {
      setError(null);
      const newTodo = await createTodo(title);
      setTodos([...todos, newTodo]);
    } catch (err) {
      setError('Failed to create todo');
      console.error(err);
    }
  };

  const handleToggle = async (id: string) => {
    try {
      setError(null);
      const todo = todos.find((t) => t.id === id);
      if (!todo) return;
      
      const updatedTodo = await toggleTodo(todo);
      setTodos(todos.map((t) => (t.id === id ? updatedTodo : t)));
    } catch (err) {
      setError('Failed to update todo');
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setError(null);
      await deleteTodo(id);
      setTodos(todos.filter((t) => t.id !== id));
    } catch (err) {
      setError('Failed to delete todo');
      console.error(err);
    }
  };

  const handleEditStart = (todo: TodoTypes) => {
    setEditingTodo(todo);
  };

  const handleUpdateTodo = async (updated: TodoTypes) => {
    try {
      setError(null);
      const savedTodo = await updateTodo(updated);
      setTodos(todos.map((t) => (t.id === updated.id ? savedTodo : t)));
      setEditingTodo(null);
    } catch (err) {
      setError('Failed to update todo');
      console.error(err);
    }
  };

  return (
    <div className="app">
      <div className="todo-container">
        <h1 className="todo-header-title">My Todo App</h1>
        
        {error && (
          <div className="error-message" style={{ 
            padding: '1rem', 
            background: '#ffebee', 
            color: '#c62828', 
            borderRadius: '8px', 
            marginBottom: '1rem' 
          }}>
            {error}
          </div>
        )}

        <TodoForm
          onAddTodo={handleAddTodo}
          onUpdateTodo={handleUpdateTodo}
          editingTodo={editingTodo}
        />

        {loading ? (
          <div className="loading" style={{ textAlign: 'center', padding: '2rem' }}>
            Loading todos...
          </div>
        ) : (
          <>
            <div className="todo-stats">
              {todos.length > 0 && (
                <p>
                  {todos.filter((t) => t.completed).length} of {todos.length} completed
                </p>
              )}
            </div>
            <TodoList
              todos={todos}
              onToggle={handleToggle}
              onDelete={handleDelete}
              onEdit={handleEditStart}
            />
          </>
        )}
      </div>
    </div>
  );
}
