
// Task Overview:
// Build a To-Do List where they can:
//     Add tasks using an input field and button.
//     Remove a task when clicking a delete button next to the task.

import { useState } from "react";

const ToDoList = () => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const addTask = () => {
    if (input.trim() === "") return; // prevent empty tasks
    setTasks([...tasks, input]);
    setInput(""); // clear input after adding
    console.log(tasks);
    
  };

  const removeTask = (idx) => {
    setTasks(tasks.filter((_,i)=>i!=idx));
  };

  const removeAll=()=>{
    setTasks([]);
  }

  return (
    <div style={{ maxWidth: "400px", margin: "auto", textAlign: "center" }}>
      <h2>To-Do List</h2>
      <input
        type="text"
        value={input}
        placeholder="Enter task..."
        style={{marginRight: "10px", padding: "10px"}}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={addTask}>Add Task</button>
      <button onClick={removeAll}>Clear List</button>
      <ul>
        Display tasks here
        {tasks.map((task, index) => (
          <li key={index} style={{ margin: "10px 0" }}>
            {task}
            <button
              onClick={() => removeTask(index)}
              style={{ marginLeft: "10px" }}
            >
              ❌
            </button>
            <button key={index} onClick={()=>setInput(task)}>edit</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ToDoList;
