import React from "react";
import TaskCard from "./Taskcard";

const TaskList = ({ tasks, onComplete, onDelete }) => {
  return (
    <div>
      {tasks.length === 0 ? (
        <p className="text-muted">No tasks yet. Add one above!</p>
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onComplete={onComplete}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
};

export default TaskList;
