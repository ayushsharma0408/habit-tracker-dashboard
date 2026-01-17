export default function FilterControls({ setFilter, setSearch, setSort }) {
  return (
    <div className="filters">
      <button onClick={() => setFilter("all")}>All</button>
      <button onClick={() => setFilter("completed")}>Completed</button>
      <button onClick={() => setFilter("incomplete")}>Incomplete</button>

      <input
        placeholder="Search habit"
        onChange={(e) => setSearch(e.target.value)}
      />

      <select onChange={(e) => setSort(e.target.value)}>
        <option value="newest">Newest</option>
        <option value="az">A–Z</option>
        <option value="completed">Completed First</option>
      </select>
    </div>
  );
}
