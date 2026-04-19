import { useState, useEffect } from "react";

export default function TaskD() {
  const items = [
    "Apple",
    "Banana",
    "Orange",
    "Mango",
    "Grapes",
    "Strawberry",
    "Pineapple",
  ];

  const [input, setInput] = useState("");
  const [filtered, setFiltered] = useState(items);

  useEffect(() => {
    const timer = setTimeout(() => {
      const result = items.filter((item) =>
        item.toLowerCase().includes(input.toLowerCase())
      );
      setFiltered(result);
    }, 500);

    // cleanup 👇 مهم جدًا
    return () => clearTimeout(timer);
  }, [input]);

  return (
    <div>
      <h2>Search</h2>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Search..."
      />

      <ul>
        {filtered.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}