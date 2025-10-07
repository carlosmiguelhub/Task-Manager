import React, { useState } from "react";
import { Card, Button, Form } from "react-bootstrap";

const TaskList = ({ tasks, updateTask, deleteTask }) => {
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editedTitle, setEditedTitle] = useState("");
  const [editedDesc, setEditedDesc] = useState("");

  const handleEdit = (task) => {
    setEditingTaskId(task.id);
    setEditedTitle(task.title);
    setEditedDesc(task.desc);
  };

  const handleSave = (id) => {
    updateTask(id, { id, title: editedTitle, desc: editedDesc });
    setEditingTaskId(null);
  };

  return (
    <div>
      {tasks.length === 0 ? (
        <p className="text-muted">No tasks yet. Add one above!</p>
      ) : (
        tasks.map((task) => (
          <Card key={task.id} className="mb-3 shadow-sm">
            <Card.Body>
              {editingTaskId === task.id ? (
                <>
                  <Form.Control
                    type="text"
                    className="mb-2"
                    value={editedTitle}
                    onChange={(e) => setEditedTitle(e.target.value)}
                  />
                  <Form.Control
                    as="textarea"
                    rows={2}
                    className="mb-2"
                    value={editedDesc}
                    onChange={(e) => setEditedDesc(e.target.value)}
                  />
                  <Button
                    variant="success"
                    size="sm"
                    className="me-2"
                    onClick={() => handleSave(task.id)}
                  >
                    Save
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setEditingTaskId(null)}
                  >
                    Cancel
                  </Button>
                </>
              ) : (
                <>
                  <Card.Title>{task.title}</Card.Title>
                  <Card.Text>{task.desc}</Card.Text>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    className="me-2"
                    onClick={() => handleEdit(task)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </Button>
                </>
              )}
            </Card.Body>
          </Card>
        ))
      )}
    </div>
  );
};

export default TaskList;
