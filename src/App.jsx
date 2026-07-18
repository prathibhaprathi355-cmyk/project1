import { useState, useRef } from 'react';
import './index.css'; // Make sure this is imported

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef(null);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') {
      alert("Please enter a task!");
      return;
    }
    setTasks([...tasks, { id: Date.now(), text: inputValue.trim() }]);
    setInputValue('');
    inputRef.current?.focus();
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="app-container">
      <div className="todo-card">
        <h1>My To-Do List</h1>
        <form onSubmit={handleAddTask} className="input-group">
          <input
            type="text"
            ref={inputRef}
            placeholder="Add a new task....."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit" className="add-btn">Add Task</button>
        </form>

        <ul className="task-list">
          {tasks.map(task => (
            <li key={task.id} className="task-item">
              <span className="task-text">{task.text}</span>
              <button className="delete-btn" onClick={() => handleDeleteTask(task.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
