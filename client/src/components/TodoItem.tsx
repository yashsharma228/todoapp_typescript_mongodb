import type { TodoTypes } from '../todo';


interface TodoItemProps {
  todo: TodoTypes;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (todo: TodoTypes) => void;
}

export const TodoItem = ({ todo, onToggle, onDelete, onEdit }: TodoItemProps) => {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="todo-checkbox"
      />
      <span className="todo-title">{todo.title}</span>
      <button
        onClick={() => onEdit(todo)}
        className="todo-edit-button"
        aria-label="Edit todo"
      >
        ✏
      </button>
      <button
        onClick={() => onDelete(todo.id)}
        className="todo-delete-button"
        aria-label="Delete todo"
      >
        ×
      </button>
    </div>
  );
};
