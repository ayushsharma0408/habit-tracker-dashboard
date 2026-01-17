export default function HabitItem({ habit, toggleHabit, deleteHabit }) {
  return (
    <div className={`habit ${habit.completed ? "done" : ""}`}>
      <div>
        <h3>{habit.name}</h3>
        <p>Goal: {habit.goal}</p>
        <p>Streak: {habit.streak} days</p>
      </div>

      <div className="habit-actions">
        <button
          className={habit.completed ? "uncomplete-btn" : "complete-btn"}
          onClick={() => toggleHabit(habit.id)}
        >
          {habit.completed ? "Undo" : "Complete"}
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteHabit(habit.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
