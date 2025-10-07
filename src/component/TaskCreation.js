import React from 'react';
import { Card } from 'react-bootstrap';
import TaskForm from './Taskform';

const TaskCreation = ({ addTask }) => {
  return (
    <Card className="shadow-sm p-4">
      <h4 className="mb-3 text-primary">Add New Task</h4>
      <TaskForm addTask={addTask} />
    </Card>
  );
};

export default TaskCreation;
