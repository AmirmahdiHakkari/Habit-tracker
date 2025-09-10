import { useContext, useRef, useEffect } from "react";
import SidebarButton from "../components/SidebarButton";
import SidebarProfile from "../components/SidebarProfile";
import { AppContext } from "../context/AppContext";
import clsx from "clsx";
import { FaTasks } from "react-icons/fa";
import type { SidebarProps } from "../types";
import { FaRegChartBar } from "react-icons/fa";

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const { theme } = useContext(AppContext);
  const isLight = theme === "light";
  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target as Node)
      ) {
        onClose();
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <div
        ref={sidebarRef}
        className={clsx(
          "fixed md:static top-0 left-0 h-full w-64 shadow transform transition-transform duration-300 z-50",
          isLight
            ? "bg-light-surface-background"
            : "bg-dark-surface-background",
          isOpen ? "translate-x-0" : "-translate-x-full",
          "md:translate-x-0 md:block"
        )}
      >
        <div
          className={clsx(
            "min-w-full h-1/12 grid grid-cols-[50px_1fr] items-center p-2",
            isLight ? "text-light-text" : "text-dark-text"
          )}
        >
          <SidebarProfile />
        </div>
        <div className="min-w-full h-11/12 p-4">
          <SidebarButton
            to="/All-habits"
            content="All Habits"
            icon={<FaTasks />}
          />
          <SidebarButton
            to="/Overview"
            content="Overview"
            icon={<FaRegChartBar />}
          />
        </div>
      </div>
    </>
  );
};

export default Sidebar;
