import TaskCard from "./TaskCard";
import TaskForm from "./TaskForm";

export default function Column({ title, tasks, onDelete, onMove, onAdd }) {
  return (
    <div style={{ flex: 1, margin: "0 8px" }}>
      <h2>{title}</h2>
      {onAdd && <TaskForm onAdd={onAdd} />}
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onMove={onMove} onDelete={onDelete} />
      ))}
    </div>
  );
}
