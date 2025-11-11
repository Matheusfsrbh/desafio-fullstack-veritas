import { useEffect, useState } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "./services/api";
import Column from "./components/Column";
import TaskForm from "./components/TaskForm";

export default function App() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAdd = async (task) => {
    const newTask = await createTask(task);
    setTasks([...tasks, newTask]);
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const handleMove = async (task, status) => {
    const updated = await updateTask(task.id, { ...task, status });
    setTasks(tasks.map((t) => (t.id === updated.id ? updated : t)));
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", padding: "16px" }}>
      {/* Formulário fica em cima */}
      <TaskForm onAdd={handleAdd} />

      {/* Colunas abaixo */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "16px" }}>
        <Column
          title="A Fazer"
          tasks={tasks.filter((t) => t.status === "todo")}
          onDelete={handleDelete}
          onMove={handleMove}
        />
        <Column
          title="Em Progresso"
          tasks={tasks.filter((t) => t.status === "doing")}
          onDelete={handleDelete}
          onMove={handleMove}
        />
        <Column
          title="Concluídas"
          tasks={tasks.filter((t) => t.status === "done")}
          onDelete={handleDelete}
          onMove={handleMove}
        />
      </div>
    </div>
  );
}
