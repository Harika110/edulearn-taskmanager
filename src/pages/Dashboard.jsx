import { useEffect, useState } from "react";
import API from "../api";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: "", description: "" });

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data.tasks);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch tasks");
    }
  };

  const handleAddTask = async () => {
    if (!newTask.title) return alert("Title required");
    try {
      await API.post("/tasks", {
        userId: user.id,
        title: newTask.title,
        description: newTask.description,
      });
      setNewTask({ title: "", description: "" });
      fetchTasks();
    } catch (err) {
      console.error(err);
      alert("Task creation failed");
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);  // FIX HERE
      fetchTasks();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  if (!user.email) return <p>Please login again.</p>;

  return (
    <div>
      <h2>Dashboard ({user.role})</h2>
      <p>Email: {user.email}</p>
      {user.role === "student" && <p>Teacher ID: {user.teacherId}</p>}

      <h3>Create Task</h3>
      <input
        placeholder="Task Title"
        value={newTask.title}
        onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
      />
      <input
        placeholder="Task Description"
        value={newTask.description}
        onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
      />
      <button onClick={handleAddTask}>Add Task</button>

      <h3>Your Tasks</h3>
      {tasks.length === 0 ? (
        <p>No tasks yet.</p>
      ) : (
        tasks.map((task) => (
          <div key={task._id}>
            <h4>{task.title}</h4>
            <p>{task.description}</p>
            <button onClick={() => deleteTask(task._id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}
