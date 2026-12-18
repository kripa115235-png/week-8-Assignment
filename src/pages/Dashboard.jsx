import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

// Display the task management dashboard.
const Dashboard = () => {
  const { user, logout } = useAuth();
  // Store all tasks retrieved from the backend.
  const [tasks, setTasks] = useState([]);

  // Store the information entered in the task form.
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    dueDate: "",
  });
  // Store the ID of the task currently being edited.
  const [editingId, setEditingId] = useState(null);
  // Track loading and notification messages.
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  // Display a notification message.
  const showMessage = (text, isError = false) => {
    setMessage(isError ? "" : text);
    setError(isError ? text : "");
    // Automatically clear the notification after a few seconds.
    setTimeout(() => {
      setMessage("");
      setError("");
    }, 3500);
  };
  // Retrieve the user's tasks from the backend.
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await api.get("/tasks");
      setTasks(response.data.tasks);
    } catch (err) {
      showMessage(
        err.response?.data?.message || "Unable to load tasks.",
        true
      );
    } finally {
      setLoading(false);
    }
  };
  // Load tasks when the dashboard first opens.
  useEffect(() => {
    fetchTasks();
  }, []);
  // Update the form when the user enters information.
  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };
  // Create a new task or update an existing task.
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formData.title.trim()) {
      showMessage("Please enter a task title.", true);
      return;
    }
    try {
      setSaving(true);
      const taskData = {
        ...formData,
        dueDate: formData.dueDate || null,
      };
      if (editingId) {
        // Update the selected task.
        await api.put(`/tasks/${editingId}`, taskData);
        showMessage("Task updated successfully.");
      } else {
        // Create a new task.
        await api.post("/tasks", taskData);
        showMessage("Task created successfully.");
      }
      // Clear the form and refresh the task list.
      setFormData({
        title: "",
        description: "",
        dueDate: "",
      });
      setEditingId(null);
      await fetchTasks();
    } catch (err) {
      showMessage(
        err.response?.data?.message || "Unable to save the task.",
        true
      );
    } finally {
      setSaving(false);
    }
  };
  // Load the selected task into the form for editing.
  const handleEdit = (task) => {
    setEditingId(task._id);
    setFormData({
      title: task.title,
      description: task.description || "",
      dueDate: task.dueDate
        ? new Date(task.dueDate).toISOString().split("T")[0]
        : "",
    });
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  // Change the completion status of a task.
  const handleToggleComplete = async (task) => {
    try {
      await api.patch(`/tasks/${task._id}`, {
        isCompleted: !task.isCompleted,
      });

      showMessage(
        task.isCompleted
          ? "Task marked as pending."
          : "Task completed successfully."
      );
      await fetchTasks();
    } catch (err) {
      showMessage(
        err.response?.data?.message || "Unable to update task.",
        true
      );
    }
  };
  // Delete a task only after the backend confirms success.
  const handleDelete = async (taskId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );
    if (!confirmed) return;
    try {
      // Send the delete request to the backend.
      await api.delete(`/tasks/${taskId}`);

      // Remove the task from the screen after successful deletion.
      setTasks((previousTasks) =>
        previousTasks.filter((task) => task._id !== taskId)
      );
      showMessage("Task deleted successfully.");
    } catch (err) {
      showMessage(
        err.response?.data?.message || "Unable to delete task.",
        true
      );
    }
  };
  // Cancel editing and clear the task form.
  const cancelEdit = () => {
    setEditingId(null);

    setFormData({
      title: "",
      description: "",
      dueDate: "",
    });
  };
  // Count completed and pending tasks.
  const completedCount = tasks.filter(
    (task) => task.isCompleted
  ).length;

  const pendingCount = tasks.length - completedCount;

  // Format task deadlines for display.
  const formatDate = (date) => {
    if (!date) return "No deadline";
    return new Date(date).toLocaleDateString();
  };
  return (
    <div className="dashboard-container">

      {/* Dashboard navigation bar */}
      <header className="dashboard-header">
        <div className="brand">
          <h2>Task Manager</h2>
        </div>
        <div className="user-section">
          <span>Welcome, {user?.name || "User"}</span>

          <button className="logout-button" onClick={logout}>
            Log Out
          </button>
        </div>
      </header>
      <main className="dashboard-main">
        {/* Dashboard introduction */}
        <section className="dashboard-heading">
          <div>
            <h1>My Tasks</h1>
            <p>Organize your work and keep track of your progress.</p>
          </div>
        </section>
        {/* Display success and error notifications */}
        {message && (
          <div className="success-message">
            {message}
          </div>
        )}
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}
        {/* Task summary cards */}
        <section className="summary-cards">
          <div className="summary-card">
            <h3>Total Tasks</h3>
            <p>{tasks.length}</p>
          </div>
          <div className="summary-card">
            <h3>Pending Tasks</h3>
            <p>{pendingCount}</p>
          </div>
          <div className="summary-card">
            <h3>Completed Tasks</h3>
            <p>{completedCount}</p>
          </div>
        </section>
        {/* Add or edit task form */}
        <section className="task-form-section">
          <h2>{editingId ? "Edit Task" : "Add New Task"}</h2>
          <form onSubmit={handleSubmit}>
            <label htmlFor="title">Task Title</label>
            <input
              id="title"
              type="text"
              name="title"
              placeholder="Enter task title"
              value={formData.title}
              onChange={handleChange}
              required
            />

            <label htmlFor="description">Description</label>

            <textarea
              id="description"
              name="description"
              placeholder="Enter task description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
            />

            <label htmlFor="dueDate">Due Date</label>

            <input
              id="dueDate"
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
            />

            <div className="form-buttons">
              <button type="submit" disabled={saving}>
                {saving
                  ? "Saving..."
                  : editingId
                  ? "Update Task"
                  : "Add Task"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="cancel-button"
                  onClick={cancelEdit}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Display all saved tasks */}
        <section className="task-list-section">
          <h2>Your Task List</h2>

          {loading ? (
            // Display loading placeholders while retrieving tasks.
            <div className="loading-skeleton">
              <div className="skeleton-card"></div>
              <div className="skeleton-card"></div>
              <div className="skeleton-card"></div>
            </div>
          ) : tasks.length === 0 ? (
            <div className="empty-state">
              <h3>No tasks yet</h3>
              <p>Add your first task using the form above.</p>
            </div>
          ) : (
            <div className="task-list">
              {tasks.map((task) => (
                <article className="task-card" key={task._id}>
                  <div className="task-details">

                    <h3
                      className={
                        task.isCompleted ? "completed-title" : ""
                      }
                    >
                      {task.title}
                    </h3>

                    <p>
                      {task.description || "No description provided."}
                    </p>

                    <span className="task-date">
                      Due: {formatDate(task.dueDate)}
                    </span>

                    <span
                      className={
                        task.isCompleted
                          ? "status completed-status"
                          : "status pending-status"
                      }
                    >
                      {task.isCompleted ? "Completed" : "Pending"}
                    </span>
                  </div>

                  {/* Task management buttons */}
                  <div className="task-actions">
                    <button
                      onClick={() => handleToggleComplete(task)}
                      className="complete-button"
                    >
                      {task.isCompleted ? "Undo" : "Complete"}
                    </button>

                    <button
                      onClick={() => handleEdit(task)}
                      className="edit-button"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(task._id)}
                      className="delete-button"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default Dashboard;