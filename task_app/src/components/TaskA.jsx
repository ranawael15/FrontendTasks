import { useState } from "react";

export default function TaskA() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  // validation
  const validate = (val) => {
    if (!val.trim()) return "An empty task cannot be added";
    if (val.length < 3) return "It must be at least 3 letters.";
    return "";
  };

  const handleAdd = () => {
    const err = validate(input);
    if (err) {
      setError(err);
      return;
    }

    setTasks([...tasks, input]);
    setInput("");
    setError("");
  };

  const handleDelete = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const isDisabled = validate(input) !== "";

  return (
    <div>
      <h2>To Do List</h2>

      <input
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
          setError(validate(e.target.value));
        }}
        placeholder= "Write the task"
      />

      <button onClick={handleAdd} disabled={isDisabled}>
        Add
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <h3>Total: {tasks.length}</h3>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            {task}
            <button onClick={() => handleDelete(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}