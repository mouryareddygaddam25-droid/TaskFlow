
import { useEffect, useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../services/taskService";

function Home() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const loadTasks = async () => {
    try {
      setError("");
      const data = await getTasks();
      setTasks(data);
    } catch {
      setError("Unable to load tasks. Please check the backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleTaskCreated = async (taskData) => {
    await createTask(taskData);
    await loadTasks();
  };

  const handleTaskUpdated = async (id, taskData) => {
    await updateTask(id, taskData);
    await loadTasks();
  };

  const handleTaskDeleted = async (id) => {
    await deleteTask(id);
    await loadTasks();
  };

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const completionRate =
    tasks.length > 0
      ? Math.round((completedTasks / tasks.length) * 100)
      : 0;

  const filteredTasks = tasks.filter((task) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      task.title.toLowerCase().includes(search) ||
      (task.description || "").toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || task.status === statusFilter;

    const matchesPriority =
      priorityFilter === "All" || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <div>
          <span className="eyebrow">WORKSPACE / OVERVIEW</span>
          <h1>Task<span>Flow.</span></h1>
          <p>Stay organized. Focus on what matters.</p>
        </div>

        <div className="header-label">
          <span className="online-dot"></span>
          Personal Workspace
        </div>
      </header>

      <section className="stats-section">
        <div className="stats-heading">
          <div>
            <span className="eyebrow">YOUR PERFORMANCE</span>
            <h2>Dashboard Overview</h2>
            <p>Track your productivity at a glance.</p>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card total-stat">
            <span className="stat-icon">▦</span>
            <p>Total Tasks</p>
            <h3>{tasks.length}</h3>
            <span className="stat-caption">All your tasks</span>
          </div>

          <div className="stat-card completed-stat">
            <span className="stat-icon">✓</span>
            <p>Completed</p>
            <h3>{completedTasks}</h3>
            <span className="stat-caption">Successfully finished</span>
          </div>

          <div className="stat-card pending-stat">
            <span className="stat-icon">◷</span>
            <p>Pending</p>
            <h3>{pendingTasks}</h3>
            <span className="stat-caption">Awaiting completion</span>
          </div>
        </div>

        <div className="progress-panel">
          <div className="progress-heading">
            <div>
              <h3>Completion Progress</h3>
              <p>Your overall task completion rate</p>
            </div>
            <strong>{completionRate}%</strong>
          </div>

          <div
            className="progress-track"
            role="progressbar"
            aria-label="Task completion progress"
            aria-valuenow={completionRate}
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <div
              className="progress-fill"
              style={{ width: `${completionRate}%` }}
            />
          </div>

          <p className="progress-caption">
            {tasks.length === 0
              ? "Create your first task to track your progress."
              : `${completedTasks} of ${tasks.length} tasks completed`}
          </p>
        </div>
      </section>

      <div className="workspace-grid">
        <div className="create-panel">
          <TaskForm onTaskCreated={handleTaskCreated} />
        </div>

        <section className="filter-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">TASK MANAGEMENT</span>
              <h2>Find Your Tasks</h2>
              <p>Search and organize your workload.</p>
            </div>
          </div>

          <label htmlFor="taskSearch">Search tasks</label>
          <input
            id="taskSearch"
            type="search"
            placeholder="Search by title or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <div className="filter-controls">
            <div>
              <label htmlFor="statusFilter">Status</label>
              <select
                id="statusFilter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div>
              <label htmlFor="priorityFilter">Priority</label>
              <select
                id="priorityFilter"
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
              >
                <option value="All">All Priorities</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>

          <p className="result-count">
            Showing <strong>{filteredTasks.length}</strong> of{" "}
            <strong>{tasks.length}</strong> tasks
          </p>
        </section>
      </div>

      {loading ? (
        <p className="loading-message">Loading your workspace...</p>
      ) : error ? (
        <p className="error-message" role="alert">{error}</p>
      ) : (
        <TaskList
          tasks={filteredTasks}
          onTaskUpdated={handleTaskUpdated}
          onTaskDeleted={handleTaskDeleted}
        />
      )}

      <footer className="dashboard-footer">
        <p>TaskFlow · Stay focused. Get things done.</p>
        <span>BUILT FOR PRODUCTIVITY</span>
      </footer>
    </main>
  );
}

export default Home;
