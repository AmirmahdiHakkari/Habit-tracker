import clsx from "clsx";
import { useContext, useState, type JSX } from "react";
import { AppContext } from "../context/AppContext";
import { Link } from "react-router";

const AllHabits = () => {
  const { theme, habits, ToggleHabitChecked, RemoveHabit } =
    useContext(AppContext);
  const isLight = theme === "light";

  const [searchName, setSearchName] = useState("");
  const [filterColor, setFilterColor] = useState("");
  const [filterChecked, setFilterChecked] = useState<
    "all" | "checked" | "unchecked"
  >("all");
  const [filterTag, setFilterTag] = useState("");
  const [filterRepeat, setFilterRepeat] = useState("");

  const filteredHabits = habits.filter((habit) => {
    const matchesName = habit.HabitName.toLowerCase().includes(
      searchName.toLowerCase()
    );
    const matchesColor = filterColor ? habit.Color === filterColor : true;
    const matchesChecked =
      filterChecked === "all"
        ? true
        : filterChecked === "checked"
        ? habit.checked
        : !habit.checked;
    const matchesTag = filterTag ? habit.Details?.Tag === filterTag : true;
    const matchesRepeat = filterRepeat
      ? habit.Details?.Repeat === filterRepeat
      : true;
    return (
      matchesName &&
      matchesColor &&
      matchesChecked &&
      matchesTag &&
      matchesRepeat
    );
  });

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex flex-col sm:flex-row flex-wrap gap-3 mb-4">
        <input
          type="text"
          placeholder="Search by name"
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
          className={clsx(
            "px-3 py-2 border rounded-md outline-none w-full sm:w-48 font-semibold transition",
            isLight
              ? "border-gray-300 text-gray-900"
              : "border-gray-600 text-white",
            "focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          )}
        />

        <select
          value={filterColor}
          onChange={(e) => setFilterColor(e.target.value)}
          className={clsx(
            "px-3 py-2 border rounded-md outline-none w-full sm:w-auto font-semibold transition",
            isLight
              ? "border-gray-300 text-gray-900"
              : "border-gray-600 text-white",
            "focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          )}
        >
          <option value="">All Colors</option>
          <option value="red">Red</option>
          <option value="blue">Blue</option>
          <option value="green">Green</option>
          <option value="yellow">Yellow</option>
          <option value="purple">Purple</option>
        </select>

        <select
          value={filterChecked}
          onChange={(e) =>
            setFilterChecked(e.target.value as "all" | "checked" | "unchecked")
          }
          className={clsx(
            "px-3 py-2 border rounded-md outline-none w-full sm:w-auto font-semibold transition",
            isLight
              ? "border-gray-300 text-gray-900"
              : "border-gray-600 text-white",
            "focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          )}
        >
          <option value="all">All</option>
          <option value="checked">Checked</option>
          <option value="unchecked">Unchecked</option>
        </select>

        <select
          value={filterTag}
          onChange={(e) => setFilterTag(e.target.value)}
          className={clsx(
            "px-3 py-2 border rounded-md outline-none w-full sm:w-auto font-semibold transition",
            isLight
              ? "border-gray-300 text-gray-900"
              : "border-gray-600 text-white",
            "focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          )}
        >
          <option value="">All Tags</option>
          <option value="Good habit">Good habit</option>
          <option value="Bad habit">Bad habit</option>
          <option value="Normal habit">Normal habit</option>
        </select>

        <select
          value={filterRepeat}
          onChange={(e) => setFilterRepeat(e.target.value)}
          className={clsx(
            "px-3 py-2 border rounded-md outline-none w-full sm:w-auto font-semibold transition",
            isLight
              ? "border-gray-300 text-gray-900"
              : "border-gray-600 text-white",
            "focus:ring-2 focus:ring-indigo-400 focus:outline-none"
          )}
        >
          <option value="">All Repeat</option>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
          <option value="yearly">Yearly</option>
        </select>
      </div>

      <div className="flex flex-col gap-2">
        {filteredHabits.map((habit) => {
          const detailChips: JSX.Element[] = [];
          if (habit.Details) {
            for (const [key, value] of Object.entries(habit.Details)) {
              detailChips.push(
                <span
                  key={habit.HabitName + key}
                  className="px-3 py-1 rounded-md bg-light-primary text-white text-sm font-semibold mr-2"
                >
                  {key === "StartDate" ? value : "# " + value}
                </span>
              );
            }
          }

          return (
            <div
              key={habit.id}
              className={clsx(
                "w-full flex flex-col sm:flex-row border-b px-4 py-2 gap-2 sm:gap-0",
                isLight ? "border-light-text" : "border-dark-text/50"
              )}
            >
              <div className="flex items-center sm:justify-center sm:w-[3%]">
                <label
                  className="flex items-center gap-3 cursor-pointer select-none group"
                  onClick={() => ToggleHabitChecked(habit.id)}
                >
                  <span
                    className={clsx(
                      "relative w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-200",
                      habit.checked
                        ? isLight
                          ? "bg-light-primary border-light-primary scale-110 shadow-lg"
                          : "bg-dark-primary border-dark-primary scale-110 shadow-lg"
                        : "bg-transparent border-gray-400 group-hover:border-gray-600"
                    )}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className={clsx(
                        "w-4 h-4 text-white transition-all duration-200",
                        habit.checked
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-0"
                      )}
                    >
                      <path
                        d="M20 6L9 17l-5-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </label>
              </div>

              <div className="flex flex-col sm:flex-row w-full justify-between">
                <div className={clsx("flex-1", habit.checked && "opacity-45")}>
                  <div
                    className={clsx(
                      "flex items-center pl-3 font-semibold text-lg",
                      isLight ? "text-light-text" : "text-dark-text"
                    )}
                  >
                    <div
                      className={clsx("w-3.5 h-3.5 mr-2 rounded-full", {
                        "bg-red": habit.Color === "red",
                        "bg-blue": habit.Color === "blue",
                        "bg-green": habit.Color === "green",
                        "bg-orange": habit.Color === "yellow",
                        "bg-purple": habit.Color === "purple",
                      })}
                    ></div>
                    <span>{habit.HabitName}</span>
                  </div>
                  <div className="flex flex-wrap items-start pl-3 gap-y-3">
                    {detailChips}
                  </div>
                </div>

                <div className="flex gap-3 justify-around mt-2 sm:mt-0 sm:w-2/12">
                  <Link
                    to={`/Edit-habit/${habit.id}`}
                    className="bg-light-primary w-1/2 h-10 text-white font-semibold rounded-md cursor-pointer flex items-center justify-center"
                  >
                    Edit
                  </Link>
                  <div
                    className="bg-red w-1/2 h-10 text-white font-semibold rounded-md cursor-pointer flex items-center justify-center"
                    onClick={() => RemoveHabit(habit.id)}
                  >
                    Delete
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AllHabits;
