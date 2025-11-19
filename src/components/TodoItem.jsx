import { useState } from "react";

export default function TodoItem({ task, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(task.text);

  const saveEdit = () => {
    if (!value.trim()) return;
    onUpdate(task.id, value);
    setEditing(false);
  };

  return (
    <li className="todo-item">
      {editing ? (
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && saveEdit()}
        />
      ) : (
        <span>{task.text}</span>
      )}

      <div className="buttons">
        {editing ? (
          <button onClick={saveEdit}>Save</button>
        ) : (
          <button onClick={() => setEditing(true)}>Edit</button>
        )}
        <button onClick={() => onDelete(task.id)}>Delete</button>
      </div>
    </li>
  );
}
