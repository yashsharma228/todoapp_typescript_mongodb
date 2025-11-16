import type { TodoTypes } from '../todo';

import { TodoItem } from './TodoItem';

interface TodoListProps {
  todos: TodoTypes[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (todo: TodoTypes) => void;
}

export const TodoList = ({ todos, onToggle, onDelete, onEdit }: TodoListProps) => {
  if (todos.length === 0) {
    return (
      <div className="todo-empty">
        <p>No todos yet. Add one above to get started!</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};
