import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import clsx from "clsx";
import type { AppWidgetSummaryProps } from "../types";
import BarChart from "./BarChart";

const AppWidgetSummary = ({
  header,
  subheader,
  data,
  cartColor,
}: AppWidgetSummaryProps) => {
  const { theme } = useContext(AppContext);
  const isLight = theme === "light";

  return (
    <div
      className={clsx(
        "w-full min-h-full p-4 rounded-xl flex shadow",
        isLight ? "bg-light-surface-background" : "bg-dark-surface-background"
      )}
    >
      <div
        className={clsx(
          "w-2/3 font-semibold",
          isLight ? "text-light-text" : "text-dark-text"
        )}
      >
        <h1 className="font-bold">{header}</h1>
        <p className="mt-5 text-4xl font-bold">{subheader}</p>
      </div>
      <div className="w-1/3 flex items-end">
        <BarChart
          data={data}
          categories={[
            "January",
            "February",
            "March",
            "April",
            "May",
            "June",
            "July",
            "August",
            "September",
            "October",
            "November",
            "December",
          ]}
          color={cartColor}
        />
      </div>
    </div>
  );
};

export default AppWidgetSummary;
