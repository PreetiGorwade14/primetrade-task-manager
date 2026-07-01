import { useEffect, useState } from "react";
import API from "../services/api";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import Card from "../components/ui/Card";

export default function UserDashboard() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data.tasks);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const stats = {
    total: tasks.length,
    pending: tasks.filter(t => t.status === "Pending").length,
    completed: tasks.filter(t => t.status === "Completed").length,
  };

  return (
    <div>
      <h2>User Dashboard</h2>

      {/* STATS */}
      <div style={styles.grid}>
        <Card>Total: {stats.total}</Card>
        <Card>Pending: {stats.pending}</Card>
        <Card>Completed: {stats.completed}</Card>
      </div>

      {/* FORM */}
      <TaskForm onAdd={async (data) => {
        await API.post("/tasks", data);
        fetchTasks();
      }} />

      {/* TASKS */}
      {tasks.map(task => (
        <TaskCard key={task._id} task={task} />
      ))}
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "10px",
    marginBottom: "20px",
  },
};