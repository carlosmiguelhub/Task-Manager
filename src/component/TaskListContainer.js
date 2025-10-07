import React from 'react';
import { Card } from 'react-bootstrap';
import TaskList from './Tasklist';

const TaskListContainer = ({ tasks, onComplete, onDelete }) => {
  return (
    <Card className="shadow-sm p-3 ">
      <h4 className="mb-3 text-success">Task List</h4>
      <TaskList
        tasks={tasks}
        onComplete={onComplete}
        onDelete={onDelete}
      />
    </Card>
  );
};

export default TaskListContainer;
