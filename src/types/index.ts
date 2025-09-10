import type { ReactElement } from "react";

export type children = {
  children: React.ReactNode;
};

export type SidebarButtonProps = {
  to: string;
  content: string;
  icon: ReactElement;
};

export type ContextType = {
  theme: string;
  onChangeTheme: (newTheme: string) => void;
  habits: Habit[];
  AddNewHabit: (newHabit: Habit) => { success: boolean };
  ToggleHabitChecked: (id: number) => void;
  UpdateHabit: (
    id: number | string,
    updatedHabit: Habit
  ) => { success: boolean };
  RemoveHabit: (id: number) => void;
};

export type Habit = {
  HabitName: string;
  Color: string;
  Details: {
    TimeOfDay: "WholeDay" | "Morning" | "Noon" | "Night";
    Repeat: "daily" | "weekly" | "monthly" | "yearly";
    Tag: "Good habit" | "Bad habit" | "Normal habit";
    StartDate: string;
  };
  checked: boolean;
  id: number;
};

export type SidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

export type NavbarProps = {
  onOpenSidebar: () => void;
};

export type AppWidgetSummaryProps = {
  header: string;
  subheader: number | string;
  data: number[];
  cartColor: string;
};

export type BarChartProps = {
  data: number[];
  categories?: string[];
  color?: string;
};

export type MultiLayerDonutChartType = {
  data: number[];
  labels: string[];
  colors?: string[];
};
