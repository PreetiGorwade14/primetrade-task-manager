import { useEffect, useState } from "react";
import API from "../services/api";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";

export default function UserDashboard() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data.tasks);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (data) => {
    await API.post("/tasks", data);
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>User Dashboard</h2>

      <TaskForm onAdd={addTask} />

      {tasks.map((t) => (
        <TaskCard key={t._id} task={t} onDelete={deleteTask} />
      ))}
    </div>
  );
}