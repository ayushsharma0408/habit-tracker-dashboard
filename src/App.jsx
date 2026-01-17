import { useEffect, useState, useRef } from "react";
import Header from "./components/Header";
import DailyStats from "./components/DailyStats";
import AddHabitForm from "./components/AddHabitForm";
import FilterControls from "./components/FilterControls";
import HabitList from "./components/HabitList";

export default function App() {
  
  const [habits, setHabits] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");


  const isFirstLoad = useRef(true);

  //  LOAD FROM LOCAL STORAGE 
  useEffect(() => {
    const savedHabits = JSON.parse(localStorage.getItem("habits"));
    if (savedHabits) {
      setHabits(savedHabits);
    }
  }, []);

  // SAVE TO LOCAL STORAGE
  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }

    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  // ACTIONS 
  const addHabit = (habit) => {
    setHabits([habit, ...habits]);
  };

  const toggleHabit = (id) => {
    setHabits(
      habits.map((habit) =>
        habit.id === id
          ? {
              ...habit,
              completed: !habit.completed,
              streak: !habit.completed ? habit.streak + 1 : 0,
            }
          : habit
      )
    );
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter((habit) => habit.id !== id));
  };

  // FILTER / SEARCH / SORT 
  let visibleHabits = habits.filter((habit) =>
    habit.name.toLowerCase().includes(search.toLowerCase())
  );

  if (filter === "completed") {
    visibleHabits = visibleHabits.filter((h) => h.completed);
  }

  if (filter === "incomplete") {
    visibleHabits = visibleHabits.filter((h) => !h.completed);
  }

  if (sort === "az") {
    visibleHabits.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (sort === "completed") {
    visibleHabits.sort((a, b) => b.completed - a.completed);
  }

  // UI 
  return (
    <div className="page">
      <div className="dashboard">
        <Header />

        <div className="section">
          <DailyStats habits={habits} />
        </div>

        <div className="section">
          <AddHabitForm addHabit={addHabit} habits={habits} />
        </div>

        <div className="section">
          <FilterControls
            setFilter={setFilter}
            setSearch={setSearch}
            setSort={setSort}
          />
        </div>

        <div className="section">
          <HabitList
            habits={visibleHabits}
            toggleHabit={toggleHabit}
            deleteHabit={deleteHabit}
          />
        </div>
      </div>
    </div>
  );
}
