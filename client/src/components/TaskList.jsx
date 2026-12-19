
import { useState } from "react";

function TaskList({ tasks, onTaskUpdated, onTaskDeleted }) {
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editData, setEditData] = useState({
    title: "",
    description: "",
    priority: "Medium",
    dueDate: "",
  });
  const [error, setError] = useState("");

  const handleEditClick = (task) => {
    setEditingTaskId(task._id);
    setError("");

    setEditData({
      title: task.title,
      description: task.description || "",
      priority: task.priority || "Medium",
      dueDate: task.dueDate
        ? new Date(task.dueDate).toISOString().slice(0, 10)
        : "",
    });
  };

  const handleEditChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEditSubmit = async (e, taskId) => {
    e.preventDefault();

    if (!editData.title.trim()) {
      setError("Task title is required.");
      return;
    }

    try {
      setError("");

      await onTaskUpdated(taskId, {
        ...editData,
        title: editData.title.trim(),
        dueDate: editData.dueDate || null,
      });

      setEditingTaskId(null);
    } catch {
      setError("Unable to update task. Please try again.");
    }
  };

  if (tasks.length === 0) {
    return (
      <section className="task-section">
        <div className="empty-state">
          <span className="empty-icon">✦</span>
          <h3>No tasks found</h3>
          <p>
            Your workspace is waiting for something great.
            Create a task or adjust your search filters.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="task-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">YOUR WORKSPACE</p>
          <h2>Your Tasks</h2>
          <p>Manage and track your daily activities.</p>
        </div>

        <span className="task-count">
          {tasks.length} {tasks.length === 1 ? "TASK" : "TASKS"}
        </span>
      </div>

      <div className="task-list">
        {tasks.map((task) => {
          const dueDate = task.dueDate
            ? new Date(task.dueDate)
            : null;

          const validDueDate =
            dueDate && !Number.isNaN(dueDate.getTime());

          const isCompleted = task.status === "Completed";

          const priority = (task.priority || "Medium").toLowerCase();

          return (
            <article
              className={`task-card ${
                isCompleted ? "completed-task" : ""
              }`}
              key={task._id}
            >
              {editingTaskId === task._id ? (
                <form
                  className="edit-task-form"
                  onSubmit={(e) => handleEditSubmit(e, task._id)}
                >
                  <h3>✦ Edit Task</h3>

                  {error && (
                    <p className="error-message" role="alert">
                      {error}
                    </p>
                  )}

                  <label htmlFor={`edit-title-${task._id}`}>
                    Task Title
                  </label>
                  <input
                    id={`edit-title-${task._id}`}
                    type="text"
                    name="title"
                    value={editData.title}
                    onChange={handleEditChange}
                    required
                  />

                  <label htmlFor={`edit-description-${task._id}`}>
                    Description
                  </label>
                  <textarea
                    id={`edit-description-${task._id}`}
                    name="description"
                    value={editData.description}
                    onChange={handleEditChange}
                  />

                  <label htmlFor={`edit-priority-${task._id}`}>
                    Priority
                  </label>
                  <select
                    id={`edit-priority-${task._id}`}
                    name="priority"
                    value={editData.priority}
                    onChange={handleEditChange}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>

                  <label htmlFor={`edit-date-${task._id}`}>
                    Due Date
                  </label>
                  <input
                    type="date"
                    id={`edit-date-${task._id}`}
                    name="dueDate"
                    value={editData.dueDate}
                    onChange={handleEditChange}
                  />

                  <div className="task-actions">
                    <button type="submit">Save Changes</button>

                    <button
                      type="button"
                      className="secondary-button"
                      onClick={() => {
                        setEditingTaskId(null);
                        setError("");
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <div className="task-card-header">
                    <h3>{task.title}</h3>

                    <span
                      className={`status-badge ${
                        isCompleted
                          ? "status-completed"
                          : "status-pending"
                      }`}
                    >
                      {isCompleted
                        ? "✓ Completed"
                        : "● In Progress"}
                    </span>
                  </div>

                  <p className="task-description">
                    {task.description || "No description provided."}
                  </p>

                  <div className="task-meta">
                    <span
                      className={`priority-badge priority-${priority}`}
                    >
                      {task.priority || "Medium"} Priority
                    </span>

                    <span className="task-date">
                      ◷ Due:{" "}
                      {validDueDate
                        ? dueDate.toLocaleDateString()
                        : "Not set"}
                    </span>
                  </div>

                  <div className="task-actions">
                    <button
                      type="button"
                      onClick={() => handleEditClick(task)}
                    >
                      Edit Task
                    </button>

                    <button
                      type="button"
                      className="secondary-button"
                      onClick={() =>
                        onTaskUpdated(task._id, {
                          status: isCompleted
                            ? "Pending"
                            : "Completed",
                        })
                      }
                    >
                      {isCompleted ? "Reopen Task" : "✓ Complete"}
                    </button>

                    <button
                      type="button"
                      className="delete-button"
                      onClick={() => onTaskDeleted(task._id)}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default TaskList;
