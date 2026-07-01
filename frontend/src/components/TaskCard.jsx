export default function TaskCard({ task, onDelete }) {
  return (
    <div style={card}>
      <div>
        <h3>{task.title}</h3>
        <p>{task.description}</p>
        <span>{task.status}</span>
      </div>

      <button onClick={() => onDelete(task._id)}>Delete</button>
    </div>
  );
}

const card = {
  display: "flex",
  justifyContent: "space-between",
  padding: 15,
  marginBottom: 10,
  background: "white",
  borderRadius: 10,
};