import { createContext } from "react";
import type { ContextType } from "../types/index";

export const AppContext = createContext<ContextType>({
  theme: "light",
  onChangeTheme: () => {},
  habits: [],
  AddNewHabit: () => ({ success: false }),
  ToggleHabitChecked: () => {},
  UpdateHabit: () => ({ success: false }),
  RemoveHabit: () => {},
});
