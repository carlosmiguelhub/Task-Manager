import React, { useState, useEffect } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import "./../components/TaskModal.css";

const TaskModal = ({ boardId, task, onClose }) => {
  const [formData, setFormData] = useState(task || {});

  useEffect(() => {
    setFormData(task);
  }, [task]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    const taskRef = doc(db, "boards", boardId, "tasks", task.id);
    await updateDoc(taskRef, {
      ...formData,
    });
    onClose();
  };

  if (!task) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h3>Edit Task</h3>

        <label>Title</label>
        <input
          name="title"
          value={formData.title || ""}
          onChange={handleChange}
        />

        <label>Status</label>
        <select name="status" value={formData.status || ""} onChange={handleChange}>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>

        <label>Priority</label>
        <select
          name="priority"
          value={formData.priority || ""}
          onChange={handleChange}
        >
          <option>Low</option>
          <option>Normal</option>
          <option>High</option>
        </select>

        <label>Due Date</label>
        <input
          type="date"
          name="dueDate"
          value={formData.dueDate || ""}
          onChange={handleChange}
        />

        <label>Description</label>
        <textarea
          name="description"
          placeholder="Add task details..."
          value={formData.description || ""}
          onChange={handleChange}
        />

        <div className="modal-actions">
          <button className="cancel" onClick={onClose}>
            Cancel
          </button>
          <button className="save" onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
