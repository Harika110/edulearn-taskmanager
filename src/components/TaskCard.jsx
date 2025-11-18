export default function TaskCard({ task, onDelete }) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "5px" }}>
      <h4>{task.title}</h4>
      <p>{task.description}</p>
      <p>{task.progress}</p>
      <button onClick={() => onDelete(task._id)}>Delete</button>
    </div>
  );
}
