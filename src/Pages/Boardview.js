import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  onSnapshot,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "../firebase";
import "../Pages/Boardview.css";
import TaskModal from "../components/TaskModal";
import { BarChart2 } from "lucide-react";
import DashNavbar from "../components/DashNavbar";


const BoardView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [taskData, setTaskData] = useState({
    title: "",
    status: "Pending",
    dueDate: "",
    priority: "Normal",
  });
  const [selectedTask, setSelectedTask] = useState(null);
  const [editingTask, setEditingTask] = useState({ id: null, field: null });
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [sortOption, setSortOption] = useState("Newest");
  const [menuOpen, setMenuOpen] = useState(false);

  // ✅ Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".header-dropdown")) setMenuOpen(false);
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  // ✅ Fetch real-time updates
  useEffect(() => {
    const q = query(collection(db, "boards", id, "tasks"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tasksData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setTasks(tasksData);
    });
    return () => unsubscribe();
  }, [id]);

  // ✅ Add task
  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!taskData.title.trim()) return;

    await addDoc(collection(db, "boards", id, "tasks"), {
      ...taskData,
      createdAt: new Date(),
    });

    setTaskData({
      title: "",
      status: "Pending",
      dueDate: "",
      priority: "Normal",
    });
  };

  // ✅ Delete task
  const handleDeleteTask = async (taskId) => {
    await deleteDoc(doc(db, "boards", id, "tasks", taskId));
  };

  // ✅ Change status
  const handleStatusChange = async (taskId, newStatus) => {
    const taskRef = doc(db, "boards", id, "tasks", taskId);
    await updateDoc(taskRef, { status: newStatus });
  };

  return (
    <>
        <DashNavbar />
       
    <div className="boardview-container">
      {/* ===== Header ===== */}
      <div className="boardview-header">
        <div className="header-info">
          <h2>Board Tasks</h2>
          <p>Manage all your tasks for this board in real-time.</p>
        </div>
      </div>

      {/* ===== Add Task Form ===== */}
      <form className="task-form" onSubmit={handleAddTask}>
        <input
          type="text"
          placeholder="Task name"
          value={taskData.title}
          onChange={(e) => setTaskData({ ...taskData, title: e.target.value })}
          required
        />
        <select
          value={taskData.status}
          onChange={(e) => setTaskData({ ...taskData, status: e.target.value })}
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>
        <select
          value={taskData.priority}
          onChange={(e) => setTaskData({ ...taskData, priority: e.target.value })}
        >
          <option>Low</option>
          <option>Normal</option>
          <option>High</option>
        </select>
        <input
          type="date"
          value={taskData.dueDate}
          onChange={(e) => setTaskData({ ...taskData, dueDate: e.target.value })}
        />
        <button type="submit">+ Add Task</button>
      </form>

      {/* ===== Filter + Search Bar + Menu ===== */}
      <div className="filter-bar">
        <input
          type="text"
          placeholder="🔍 Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option>All</option>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>

        <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
          <option>All</option>
          <option>Low</option>
          <option>Normal</option>
          <option>High</option>
        </select>

        <select value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
          <option>Newest</option>
          <option>Oldest</option>
          <option>Due Date ↑</option>
          <option>Due Date ↓</option>
          <option>Priority ↑</option>
          <option>Priority ↓</option>
          <option>Title A–Z</option>
          <option>Title Z–A</option>
        </select>

        {/* ✅ Dropdown moved beside filter bar */}
        <div className="header-dropdown">
          <button
            className="dropdown-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰ Menu
          </button>
          {menuOpen && (
            <div className="dropdown-content">
              <button onClick={() => navigate("/dashboard")}>
                ➕ Create New Board
              </button>
              <button onClick={() => navigate("/dashboard-analytics")}>
                <BarChart2 size={16} style={{ marginRight: "6px" }} />
                Analytics
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ===== Task Table ===== */}
      <div className="task-table">
        <div className="task-header">
          <span>Task</span>
          <span>Status</span>
          <span>Priority</span>
          <span>Due Date</span>
          <span>Action</span>
        </div>

        {tasks.length > 0 ? (
          tasks
            .filter((task) => {
              const matchesSearch = task.title
                .toLowerCase()
                .includes(searchTerm.toLowerCase());
              const matchesStatus =
                statusFilter === "All" || task.status === statusFilter;
              const matchesPriority =
                priorityFilter === "All" || task.priority === priorityFilter;
              return matchesSearch && matchesStatus && matchesPriority;
            })
            .sort((a, b) => {
              if (sortOption === "Newest") {
                return (
                  new Date(b.createdAt?.seconds * 1000) -
                  new Date(a.createdAt?.seconds * 1000)
                );
              }
              if (sortOption === "Oldest") {
                return (
                  new Date(a.createdAt?.seconds * 1000) -
                  new Date(b.createdAt?.seconds * 1000)
                );
              }
              if (sortOption === "Due Date ↑") {
                return new Date(a.dueDate || 0) - new Date(b.dueDate || 0);
              }
              if (sortOption === "Due Date ↓") {
                return new Date(b.dueDate || 0) - new Date(a.dueDate || 0);
              }
              if (sortOption === "Priority ↑") {
                const order = { Low: 1, Normal: 2, High: 3 };
                return order[a.priority] - order[b.priority];
              }
              if (sortOption === "Priority ↓") {
                const order = { Low: 1, Normal: 2, High: 3 };
                return order[b.priority] - order[a.priority];
              }
              if (sortOption === "Title A–Z") {
                return a.title.localeCompare(b.title);
              }
              if (sortOption === "Title Z–A") {
                return b.title.localeCompare(a.title);
              }
              return 0;
            })
            .map((task) => (
              <div
                className="task-row"
                key={task.id}
                onClick={() => setSelectedTask(task)}
              >
                {/* Title */}
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingTask({ id: task.id, field: "title" });
                  }}
                >
                  {editingTask.id === task.id &&
                  editingTask.field === "title" ? (
                    <input
                      type="text"
                      autoFocus
                      defaultValue={task.title}
                      onBlur={async (e) => {
                        await updateDoc(
                          doc(db, "boards", id, "tasks", task.id),
                          { title: e.target.value }
                        );
                        setEditingTask({ id: null, field: null });
                      }}
                      onKeyDown={async (e) => {
                        if (e.key === "Enter") {
                          await updateDoc(
                            doc(db, "boards", id, "tasks", task.id),
                            { title: e.target.value }
                          );
                          setEditingTask({ id: null, field: null });
                        }
                      }}
                    />
                  ) : (
                    task.title
                  )}
                </span>

                {/* Status */}
                <span className={`status ${task.status.toLowerCase()}`}>
                  {task.status}
                </span>

                {/* Priority */}
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingTask({ id: task.id, field: "priority" });
                  }}
                >
                  {editingTask.id === task.id &&
                  editingTask.field === "priority" ? (
                    <select
                      autoFocus
                      defaultValue={task.priority}
                      onBlur={async (e) => {
                        await updateDoc(
                          doc(db, "boards", id, "tasks", task.id),
                          { priority: e.target.value }
                        );
                        setEditingTask({ id: null, field: null });
                      }}
                    >
                      <option>Low</option>
                      <option>Normal</option>
                      <option>High</option>
                    </select>
                  ) : (
                    task.priority
                  )}
                </span>

                {/* Due Date */}
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingTask({ id: task.id, field: "dueDate" });
                  }}
                >
                  {editingTask.id === task.id &&
                  editingTask.field === "dueDate" ? (
                    <input
                      type="date"
                      autoFocus
                      defaultValue={task.dueDate || ""}
                      onBlur={async (e) => {
                        await updateDoc(
                          doc(db, "boards", id, "tasks", task.id),
                          { dueDate: e.target.value }
                        );
                        setEditingTask({ id: null, field: null });
                      }}
                    />
                  ) : task.dueDate ? (
                    new Date(task.dueDate).toLocaleDateString()
                  ) : (
                    "—"
                  )}
                </span>

                {/* Actions */}
                <div className="actions">
                  <select
                    onChange={(e) =>
                      handleStatusChange(task.id, e.target.value)
                    }
                    value={task.status}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Done</option>
                  </select>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteTask(task.id);
                    }}
                  >
                    🗑
                  </button>
                </div>
              </div>
            ))
        ) : (
          <p className="no-task">No tasks yet. Add one above!</p>
        )}

        {selectedTask && (
          <TaskModal
            boardId={id}
            task={selectedTask}
            onClose={() => setSelectedTask(null)}
          />
        )}
      </div>
    </div>
    </>
  );
};

export default BoardView;
