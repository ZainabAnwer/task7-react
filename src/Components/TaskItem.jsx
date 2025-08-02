import React, { useState } from 'react';

const priorityColor = {
  High: 'red',
  Medium: 'orange',
  Low: 'green',
};

const TaskItem = ({ task, onDelete }) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div
      className={`task-card priority-${task.priority.toLowerCase()} ${
        task.removing ? 'slide-out' : ''
      }`}
    >
      <h3 onClick={() => setShowDetails(!showDetails)} style={{ cursor: 'pointer' }}>
        {task.title} {showDetails ? '▲' : '▼'}
      </h3>

      {showDetails && (
        <>
          <p>{task.desc}</p>
          <p
            style={{
              color: priorityColor[task.priority],
              fontWeight: 'bold',
            }}
          >
            Priority: {task.priority}
          </p>
        </>
      )}

      <button onClick={() => onDelete(task.id)}>❌ Delete</button>
    </div>
  );
};

export default TaskItem;
