
import { useEffect, useState } from 'react';
import './App.css';

import {
  getTasks,
  addTask as createTask,
  updateTask,
  deleteTask,
  type Task
} from './services/api';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load tasks from backend
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const data = await getTasks();
        setTasks(data);
      } catch {
        setError('Unable to connect to backend server.');
      } finally {
        setLoading(false);
      }
    };

    void loadTasks();
  }, []);

  // Add task
  const handleAddTask = async () => {
    if (!newTask.trim()) return;

    try {
      const task = await createTask(newTask.trim());
      setTasks(prev => [...prev, task]);
      setNewTask('');
      setError('');
    } catch {
      setError('Failed to add task.');
    }
  };

  // Toggle task
  const handleToggleTask = async (id: number) => {
    const task = tasks.find(t => t.id === id);

    if (!task) return;

    try {
      const updatedTask = await updateTask(
        id,
        !task.completed
      );

      setTasks(prev =>
        prev.map(t => t.id === id ? updatedTask : t)
      );
      setError('');
    } catch {
      setError('Failed to update task.');
    }
  };

  // Delete task
  const handleDeleteTask = async (id: number) => {
    try {
      await deleteTask(id);
      setTasks(prev => prev.filter(t => t.id !== id));
      setError('');
    } catch {
      setError('Failed to delete task.');
    }
  };

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    if (filter === 'pending') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter(t => !t.completed).length;
  const completedTasks = tasks.filter(t => t.completed).length;

  return (
    <div className="app">

      <header className="header">
        <h1>DevSecOps Task Manager</h1>
        <p>Manage your development tasks efficiently</p>
      </header>

      <main className="container">

        <section className="stats">
          <div className="stat-card">
            <h3>Total Tasks</h3>
            <h2>{totalTasks}</h2>
          </div>

          <div className="stat-card">
            <h3>Pending</h3>
            <h2>{pendingTasks}</h2>
          </div>

          <div className="stat-card">
            <h3>Completed</h3>
            <h2>{completedTasks}</h2>
          </div>
        </section>

        <section className="task-section">
          <h2>My Tasks</h2>

          <div className="task-input">
            <input
              type="text"
              placeholder="Enter a new task..."
              value={newTask}
              onChange={e => setNewTask(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') void handleAddTask();
              }}
            />

            <button onClick={() => void handleAddTask()}>
              Add Task
            </button>
          </div>

          <div className="filters">
            <button onClick={() => setFilter('all')}>All</button>
            <button onClick={() => setFilter('pending')}>Pending</button>
            <button onClick={() => setFilter('completed')}>Completed</button>
          </div>

          {error && <p className="empty">{error}</p>}

          <div className="task-list">

            {loading ? (
              <p className="empty">Loading tasks...</p>
            ) : (
              <>
                {filteredTasks.map(task => (
                  <div className="task-item" key={task.id}>
                    <div>
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => void handleToggleTask(task.id)}
                      />

                      <span className={task.completed ? 'completed' : ''}>
                        {task.title}
                      </span>
                    </div>

                    <button
                      className="delete-btn"
                      onClick={() => void handleDeleteTask(task.id)}
                    >
                      Delete
                    </button>
                  </div>
                ))}

                {filteredTasks.length === 0 && (
                  <p className="empty">No tasks found.</p>
                )}
              </>
            )}

          </div>
        </section>

      </main>
    </div>
  );
}

export default App;
