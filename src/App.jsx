import React, { useEffect, useState } from 'react';
import TaskForm from './Components/TaskForm';
import TaskList from './Components/TaskList';
import FilterBar from './Components/FilterBar';
import './index.css';

const App = () => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const deleteTask = (id) => {
    const updatedTasks = tasks.map(t =>
      t.id === id ? { ...t, removing: true } : t
    );
    setTasks(updatedTasks);
    setTimeout(() => {
      setTasks(tasks.filter(task => task.id !== id));
    }, 300); // match CSS animation duration
  };

  const filteredTasks =
    filter === 'All' ? tasks : tasks.filter(task => task.priority === filter);

  return (
    <div className="app">
      <h1>🎯 Task Tracker</h1>
      <TaskForm onAdd={addTask} />
      <FilterBar selected={filter} onFilterChange={setFilter} />
      <TaskList tasks={filteredTasks} onDelete={deleteTask} />
    </div>
  );
};

export default App;
