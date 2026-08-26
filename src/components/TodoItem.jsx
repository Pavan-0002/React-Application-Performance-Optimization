import { memo } from "react";

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={todo.completed ? "todo completed" : "todo"}>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span>{todo.text}</span>
      </label>
      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
  );
}

export default memo(TodoItem);
