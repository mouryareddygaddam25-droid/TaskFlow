
import { useState } from "react";

function TaskForm({ onTaskCreated }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    dueDate: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    try {
      setError("");

      await onTaskCreated({
        ...formData,
        dueDate: formData.dueDate || null,
      });

      setFormData({
        title: "",
        description: "",
        priority: "Medium",
        dueDate: "",
      });
    } catch {
      setError("Unable to create task. Please try again.");
    }
  };

  return (
    <div className="create-panel">
      <form onSubmit={handleSubmit}>
        <div className="panel-heading">
          <h2>Create a New Task</h2>
          <p>Add a task and organize your work.</p>
        </div>

        {error && <p role="alert">{error}</p>}

        <label htmlFor="title">Task Title</label>
        <input
          id="title"
          type="text"
          name="title"
          placeholder="e.g. Complete project documentation"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          placeholder="Add more details about this task..."
          value={formData.description}
          onChange={handleChange}
        />

        <label htmlFor="priority">Priority Level</label>
        <select
          id="priority"
          name="priority"
          value={formData.priority}
          onChange={handleChange}
        >
          <option value="Low">Low Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="High">High Priority</option>
        </select>

        <label htmlFor="dueDate">Due Date</label>
        <input
          id="dueDate"
          type="date"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
        />

        <button type="submit">+ Create Task</button>
      </form>
    </div>
  );
}

export default TaskForm;
