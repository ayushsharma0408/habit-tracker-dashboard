import HabitItem from "./HabitItem";

export default function HabitList({ habits, toggleHabit, deleteHabit }) {
  if (!habits.length) {
    return <p className="empty">No habits yet</p>;
  }

  return (
    <div className="habit-list">
      {habits.map((habit) => (
        <HabitItem
          key={habit.id}
          habit={habit}
          toggleHabit={toggleHabit}
          deleteHabit={deleteHabit}
        />
      ))}
    </div>
  );
}
