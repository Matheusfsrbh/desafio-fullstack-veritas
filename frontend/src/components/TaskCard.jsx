export default function TaskCard({ task, onMove, onDelete }) {
  const nextStatus = { todo: "doing", doing: "done", done: "todo" }[task.status];

  return (
    <div style={{ border: "1px solid #aaa", padding: "8px", margin: "8px 0", borderRadius: "4px" }}>
      <strong>{task.title}</strong>
      {task.description && <p>{task.description}</p>}
      <div>
        <button onClick={() => onMove(task, nextStatus)}>➡️</button>
        <button onClick={() => onDelete(task.id)}>🗑️</button>
      </div>
    </div>
  );
}
