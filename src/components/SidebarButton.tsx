import { NavLink } from "react-router-dom";
import type { SidebarButtonProps } from "../types";
import clsx from "clsx";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const SidebarButton = ({ to, content, icon }: SidebarButtonProps) => {
  const { theme } = useContext(AppContext);
  const isLight = theme === "light";
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        clsx(
          "min-w-full h-12 flex items-center p-3 rounded-md transition mb-5 font-semibold",
          isLight
            ? isActive
              ? "bg-light-primary hover:bg-indigo-700 text-dark-text"
              : "hover:bg-indigo-900/15"
            : isActive
            ? "bg-light-primary hover:bg-indigo-700 text-dark-text"
            : "hover:bg-indigo-300/15 text-dark-text"
        )
      }
    >
      {icon}
      <span className="ml-3">{content}</span>
    </NavLink>
  );
};

export default SidebarButton;
