import { useState } from 'react';
import './App.css';

function App() {
  const [task, setTask] = useState('');
  const [message, setMessage] = useState('');

  const handleAddTask = async () => {
    if (!task.trim()) return;

    try {
      const response = await fetch('http://localhost:5000/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title: task })
      });

      if (response.ok) {
        const data = await response.json();
        setMessage('Task added successfully!');
        setTask('');
      } else {
        setMessage('Failed to add task.');
      }
    } catch (error) {
      console.error('Error adding task:', error);
      setMessage('Error adding task.');
    }
  };

  return (
    <div className="app-container">
      <h1>Task Manager</h1>
      <input
        type="text"
        value={task}
        placeholder="Enter task"
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={handleAddTask}>Add Task</button>
      <p>{message}</p>
    </div>
  );
}

export default App;
