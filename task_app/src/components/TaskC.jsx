import { useState } from "react";
import UserForm from "./UserForm";

export default function TaskC() {
  const [users, setUsers] = useState([]);

  const addUser = (user) => {
    setUsers([...users, user]);
  };

  return (
    <div>
      <h2>Users List</h2>

      <UserForm addUser={addUser} />

      <ul>
        {users.map((user, index) => (
          <li key={index}>
            {user.name} - {user.age}
          </li>
        ))}
      </ul>
    </div>
  );
}