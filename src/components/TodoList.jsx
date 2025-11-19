import TodoItem from "./TodoItem";

export default function TodoList({ tasks, onDelete, onUpdate }) {
  if (tasks.length === 0) {
    return <p className="empty-text">No tasks yet. Add one!</p>;
  }

  return (
    <ul>
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  );
}
