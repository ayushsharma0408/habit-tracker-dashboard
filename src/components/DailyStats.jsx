export default function DailyStats({ habits }) {
  const total = habits.length;
  const completed = habits.filter((h) => h.completed).length;
  const percent = total ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="stats">
      <div>
        <strong>{total}</strong>
        <p>Total Habits</p>
      </div>
      <div>
        <strong>{completed}</strong>
        <p>Completed</p>
      </div>
      <div>
        <strong>{percent}%</strong>
        <p>Progress</p>
      </div>
    </div>
  );
}
