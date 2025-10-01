import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:8080/api/tasks";

function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Fetch all tasks
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    const res = await axios.get(API_URL);
    setTasks(res.data);
  };

  const addTask = async (e) => {
    e.preventDefault();
    const res = await axios.post(API_URL, { title, description });
    setTasks([...tasks, res.data]);
    setTitle("");
    setDescription("");
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleComplete = async (task) => {
    const updated = { ...task, completed: !task.completed };
    const res = await axios.put(`${API_URL}/${task.id}`, updated);
    setTasks(tasks.map((t) => (t.id === task.id ? res.data : t)));
  };

  return (
    <div className="container mt-4 justify-content-center align-items-center ms-5">
      <h2 className="text-center mb-4">Task Manager ✅</h2>

      {/* Add Task Form */}
      <form onSubmit={addTask} className="mb-3">
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="form-control mb-2"
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="form-control mb-2"
        />
        <button type="submit" className="btn btn-primary w-100">Add Task</button>
      </form>

      {/* Task List */}
      <ul className="list-group">
        {tasks.map((task) => (
          <li
            key={task.id}
            className={`list-group-item d-flex justify-content-between align-items-center ${
              task.completed ? "list-group-item-success" : ""
            }`}
          >
            <div>
              <h5>{task.title}</h5>
              <p>{task.description}</p>
              <small>Created: {new Date(task.createdAt).toLocaleString()}</small>
            </div>
            <div>
              <button
                className="btn btn-sm btn-success me-2"
                onClick={() => toggleComplete(task)}
              >
                {task.completed ? "Undo" : "Complete"}
              </button>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => deleteTask(task.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskManager;
