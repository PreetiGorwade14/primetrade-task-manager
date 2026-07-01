import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const submit = () => {
    if (!title) return;
    onAdd({ title, description });
    setTitle("");
    setDescription("");
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
      <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
      <button onClick={submit}>Add</button>
    </div>
  );
}