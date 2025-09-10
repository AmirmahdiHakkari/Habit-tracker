import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import type { ApexOptions } from "apexcharts";
import Chart from "react-apexcharts";
const AreaChart: React.FC = () => {
  const { theme } = useContext(AppContext);
  const isLight = theme === "light";

  const series = [
    {
      name: "good habit",
      data: [31, 40, 28, 51, 42, 80, 100, 80, 90, 60, 100, 150],
    },
    {
      name: "bad habit",
      data: [11, 32, 45, 32, 34, 52, 40, 90, 80, 70, 50, 100],
    },
  ];

  const options: ApexOptions = {
    chart: {
      type: "area",
      height: 350,
      toolbar: {
        show: false,
      },
      foreColor: "#A0AEC0",
      animations: {
        enabled: true,
        speed: 800,
      },
    },
    stroke: {
      curve: "smooth",
      width: 2,
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: [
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
      ],
      axisBorder: {
        color: "#4B5563",
      },
      axisTicks: {
        color: "#4B5563",
      },
    },
    grid: {
      borderColor: "#4B5563",
      strokeDashArray: 5,
    },
    tooltip: {
      theme: "dark",
      shared: true,
      intersect: false,
      style: {
        fontSize: "14px",
      },
      x: {
        show: true,
      },
      y: {
        formatter: (val) => `${val}`,
      },
    },
    legend: {
      position: "top",
      horizontalAlign: "right",
      fontWeight: 600,
      fontSize: "14px",
      labels: {
        colors: isLight ? "#000000" : "#ffffff",
      },
      markers: {
        strokeWidth: 0,
        shape: "circle",
        offsetX: -3,
      },
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        type: "vertical",
        opacityFrom: 0.6,
        opacityTo: 0.1,
        stops: [50, 100],
      },
    },
    colors: ["#00e396", "#008ffb"],
  };

  return (
    <div className="max-w-full h-96">
      <Chart
        options={options}
        series={series}
        type="area"
        width="100%"
        height="95%"
      />
    </div>
  );
};

export default AreaChart;
