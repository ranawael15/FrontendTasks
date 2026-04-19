import { useState } from "react";

export default function TaskB() {
  const [input, setInput] = useState("");

  const getStatus = () => {
    if (input.length < 10) return "Too short";
    if (input.length <= 20) return "Good";
    return "Too long";
  };

  const handleChange = (e) => {
    if (e.target.value.length <= 30) {
      setInput(e.target.value);
    }
  };

  return (
    <div>
      <h2>Character Counter</h2>

      <input value={input} onChange={handleChange} />

      <p>Characters: {input.length}</p>
      <p>Status: {getStatus()}</p>
    </div>
  );
}