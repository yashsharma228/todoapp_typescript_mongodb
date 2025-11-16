import { useState, useEffect } from 'react';
import type { TodoTypes } from '../todo';

interface TodoFormProps {
  onAddTodo: (title: string) => void;
  onUpdateTodo: (todo: TodoTypes) => void;
  editingTodo: TodoTypes | null;
}

export const TodoForm = ({ onAddTodo, onUpdateTodo, editingTodo }: TodoFormProps) => {
  const [input, setInput] = useState('');

  useEffect(() => {
    if (editingTodo) {
      setInput(editingTodo.title);
    } else {
      setInput('');
    }
  }, [editingTodo]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (input.trim() === '') return;

    if (editingTodo) {
      // update
      onUpdateTodo({ ...editingTodo, title: input.trim() });
    } else {
      // add new
      onAddTodo(input.trim());
    }

    setInput('');
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={editingTodo ? 'Edit todo...' : 'Add a new todo...'}
        className="todo-input"
      />
      <button type="submit" className="todo-button">
        {editingTodo ? 'Update Todo' : 'Add Todo'}
      </button>
      {editingTodo && (
        <button
          type="button"
          onClick={() => setInput('')}
          className="todo-button"
          style={{ background: '#6c757d', marginLeft: '0.5rem' }}
        >
          Cancel
        </button>
      )}
    </form>
  );
};
