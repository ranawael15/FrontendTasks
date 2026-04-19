import { useState } from "react";

export default function UserForm({ addUser }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // validation
    if (!name.trim()) {
      setError("Name is required");
      return;
    }

    if (!age || isNaN(age) || age <= 18) {
      setError("Age must be a number > 18");
      return;
    }

    // send data to parent
    addUser({ name, age });

    // reset form
    setName("");
    setAge("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add User</h3>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />

      <input
        value={age}
        onChange={(e) => setAge(e.target.value)}
        placeholder="Age"
      />

      <button type="submit">Add</button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}