import { useEffect, useState } from "react";
import type { children, Habit } from "../types";
import { AppContext } from "./AppContext";
import { mockHabits } from "../mock/mockHabits";

export const ContextProvider: React.FC<children> = ({ children }) => {
  const [theme, setTheme] = useState<string>(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  function onChangeTheme(newVal: string) {
    setTheme(newVal);
  }

  const [habits, setHabits] = useState<Habit[]>(() => {
    const raw = localStorage.getItem("habits");
    return raw ? JSON.parse(raw) : mockHabits;
  });

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  function AddNewHabit(newHabit: Habit) {
    const exists = habits.some(
      (h) =>
        h.HabitName.trim().toLowerCase() ===
        newHabit.HabitName.trim().toLowerCase()
    );

    if (exists) {
      return { success: false };
    }

    const id = new Date().getTime();
    setHabits((prev) => [
      ...prev,
      {
        ...newHabit,
        checked: !!newHabit.checked,
        id,
      },
    ]);

    return { success: true };
  }

  function ToggleHabitChecked(id: number) {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id ? { ...habit, checked: !habit.checked } : habit
      )
    );
    console.log(habits);
  }

  function UpdateHabit(id: number | string, updatedHabit: Habit) {
    const exists = habits.some(
      (h) =>
        h.HabitName.trim().toLowerCase() ===
          updatedHabit.HabitName.trim().toLowerCase() && h.id !== id
    );

    if (exists) {
      return { success: false };
    }

    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === Number(id)
          ? { ...habit, ...updatedHabit, id: habit.id }
          : habit
      )
    );

    return { success: true };
  }

  function RemoveHabit(id: number) {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  }

  return (
    <AppContext.Provider
      value={{
        theme,
        onChangeTheme,
        habits,
        AddNewHabit,
        ToggleHabitChecked,
        UpdateHabit,
        RemoveHabit,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
