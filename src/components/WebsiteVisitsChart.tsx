import React from "react";
import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";

const WebsiteVisitsChart: React.FC = () => {
  const series = [
    {
      name: "Good habit",
      data: [5, 6, 5, 6, 4, 3, 2, 8, 4, 7, 5, 4],
    },
    {
      name: "Bad habit",
      data: [5, 3, 4, 3, 6, 6, 7, 4, 5, 3, 5, 6],
    },
  ];

  const options: ApexOptions = {
    chart: {
      type: "bar",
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
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "60%",
        borderRadius: 2,
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 2,
      colors: ["transparent"],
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
    },
    fill: {
      opacity: 1,
    },
    legend: {
      position: "top",
      horizontalAlign: "right",
      fontWeight: 600,
      fontSize: "14px",
      labels: {
        colors: "#fffff",
      },
      markers: {
        strokeWidth: 0,
        shape: "circle",
        offsetX: -3,
      },
    },
    grid: {
      borderColor: "#2D3748",
      row: {
        colors: ["transparent"],
      },
    },
    tooltip: {
      theme: "dark",
      style: {
        fontSize: "14px",
      },
      marker: {
        show: true,
      },
      y: {
        formatter: (val) => `${val}`,
        title: {
          formatter: (seriesName) => `${seriesName}:`,
        },
      },
      fillSeriesColor: false,
      custom: undefined,
    },
  };

  return (
    <div className="max-w-full">
      <Chart options={options} series={series} type="bar" height={350} />
    </div>
  );
};

export default WebsiteVisitsChart;
