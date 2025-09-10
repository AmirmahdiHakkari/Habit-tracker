import { AppContext } from "../context/AppContext";
import { useContext } from "react";
import clsx from "clsx";
import EditHabitForm from "../components/EditHabitForm";

const EditHabit = () => {
  const { theme } = useContext(AppContext);
  const isLight = theme === "light";

  return (
    <div
      className={clsx(
        "w-full h-auto sm:h-11/12 flex flex-col sm:flex-row items-start sm:items-center justify-center p-3 sm:p-0",
        isLight ? "bg-light-main-background" : "bg-dark-main-background"
      )}
    >
      <div
        className={clsx(
          "w-full sm:w-3/4 sm:h-10/12 shadow rounded-md flex flex-col",
          isLight ? "bg-light-surface-background" : "bg-dark-surface-background"
        )}
      >
        <h2
          className={clsx(
            "w-full h-auto sm:h-1/12 flex items-center text-2xl font-semibold px-3 py-3",
            isLight ? "text-light-text" : "text-dark-text"
          )}
        >
          Edit habit
        </h2>
        <EditHabitForm />
      </div>
    </div>
  );
};

export default EditHabit;
