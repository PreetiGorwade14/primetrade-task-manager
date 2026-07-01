import { useEffect, useState } from "react";
import API from "../services/api";
import Card from "../components/ui/Card";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    API.get("/admin/dashboard").then(res => setStats(res.data.stats));
  }, []);

  if (!stats) return <p>Loading...</p>;

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <div style={styles.grid}>
        <Card>Users: {stats.totalUsers}</Card>
        <Card>Tasks: {stats.totalTasks}</Card>
        <Card>Completed: {stats.completedTasks}</Card>
        <Card>Pending: {stats.pendingTasks}</Card>
      </div>
    </div>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "12px",
  },
};