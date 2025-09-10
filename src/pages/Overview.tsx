import clsx from "clsx";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import AppWidgetSummary from "../components/AppWidgetSummary";
import MultiLayerDonutChart from "../components/MultiLayerDonutChart";
import WebsiteVisitsChart from "../components/WebsiteVisitsChart";
import AreaChart from "../components/AreaChart";

const Overview = () => {
  const { theme, habits } = useContext(AppContext);
  const isLight = theme === "light";

  return (
    <div
      className={clsx(
        "max-w-screen md:min-w-full min-h-11/12 p-4",
        isLight ? "bg-light-main-background" : "bg-dark-main-background"
      )}
    >
      <div className="min-w-full min-h-44 gap-5 mb-6 grid grid-cols-1 xl:grid-cols-3">
        <AppWidgetSummary
          header="total habits"
          subheader={habits.length}
          data={[15, 25, 35, 20, 45, 35, 70, 45, 20, 50, 65, 90]}
          cartColor="#00B8D9"
        />
        <AppWidgetSummary
          header="good habit"
          subheader={
            habits.filter((h) => h.Details.Tag === "Good habit").length
          }
          data={[10, 15, 35, 25, 45, 30, 50, 35, 20, 35, 50, 70]}
          cartColor="#00a76f"
        />
        <AppWidgetSummary
          header="bad habit"
          subheader={habits.filter((h) => h.Details.Tag === "Bad habit").length}
          data={[5, 15, 35, 20, 45, 5, 15, 35, 20, 45, 10, 50]}
          cartColor="#FF5630"
        />
      </div>

      <div className="max-w-full min-h-96 gap-5 mb-6 grid grid-cols-1 xl:grid-cols-[1fr_2fr]">
        <div
          className={clsx(
            "max-w-full h-full p-4 rounded-xl shadow font-semibold",
            isLight
              ? "bg-light-surface-background text-light-text"
              : "bg-dark-surface-background text-dark-text"
          )}
        >
          <h1 className="font-bold">total habits</h1>
          <MultiLayerDonutChart
            data={[
              habits.filter((h) => h.Details.Tag === "Good habit").length,
              habits.filter((h) => h.Details.Tag === "Normal habit").length,
              habits.filter((h) => h.Details.Tag === "Bad habit").length,
            ]}
            labels={["Good", "Normal", "Bad"]}
            colors={["#00a76f", "#00B8D9", "#FF5630"]}
          />
        </div>

        <div
          className={clsx(
            "max-w-full h-full p-4 rounded-xl shadow font-semibold",
            isLight
              ? "bg-light-surface-background text-light-text"
              : "bg-dark-surface-background text-dark-text"
          )}
        >
          <WebsiteVisitsChart />
        </div>
      </div>

      <div className="max-w-full min-h-96 mb-6 rounded-md p-4">
        <AreaChart />
      </div>
    </div>
  );
};

export default Overview;
