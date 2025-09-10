import type { Habit } from "../types";

export const mockHabits: Habit[] = [
  {
    HabitName: "Workout",
    Color: "red",
    Details: {
      TimeOfDay: "Morning",
      Repeat: "daily",
      Tag: "Good habit",
      StartDate: "2025-09-01",
    },
    checked: true,
    id:1
  },
  {
    HabitName: "Read Book",
    Color: "green",
    Details: {
      TimeOfDay: "WholeDay",
      Repeat: "daily",
      Tag: "Good habit",
      StartDate: "2025-09-02",
    },
    checked: true,
    id:2
  },
  {
    HabitName: "Meditation",
    Color: "blue",
    Details: {
      TimeOfDay: "Morning",
      Repeat: "daily",
      Tag: "Good habit",
      StartDate: "2025-09-03",
    },
    checked: false,
    id:3
  },
  {
    HabitName: "Smoking",
    Color: "purple",
    Details: {
      TimeOfDay: "Night",
      Repeat: "daily",
      Tag: "Bad habit",
      StartDate: "2025-09-01",
    },
    checked: false,
    id:4
  },
  {
    HabitName: "Drink",
    Color: "yellow",
    Details: {
      TimeOfDay: "Night",
      Repeat: "daily",
      Tag: "Bad habit",
      StartDate: "2025-09-01",
    },
    checked: true,
    id:5
  },
];
