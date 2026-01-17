import { useState } from "react";

export default function AddHabitForm({ addHabit, habits }) {
  const [name, setName] = useState("");
  const [goal, setGoal] = useState("");

  const handleAdd = () => {
    if (!name.trim()) return alert("Habit name required");

    if (habits.some((h) => h.name.toLowerCase() === name.toLowerCase()))
      return alert("Duplicate habit");

    addHabit({
      id: Date.now(),
      name,
      goal,
      completed: false,
      createdAt: new Date(),
      streak: 0,
      category: "General",
      notes: "",
    });

    setName("");
    setGoal("");
  };

  return (
    <div className="add-habit">
      <input
        placeholder="Habit name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Goal (eg: 10 mins)"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
      />
      <button onClick={handleAdd}>Add Habit</button>
    </div>
  );
}
