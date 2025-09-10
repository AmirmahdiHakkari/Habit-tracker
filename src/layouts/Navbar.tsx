import { useContext } from "react";
import { FaBars, FaPlus } from "react-icons/fa";
import { Link, useLocation } from "react-router";
import { AppContext } from "../context/AppContext";
import type { NavbarProps } from "../types";
import clsx from "clsx";

const Navbar = ({ onOpenSidebar }: NavbarProps) => {
  const { theme, onChangeTheme } = useContext(AppContext);
  const isLight = theme === "light";
  const location = useLocation();

  return (
    <div className="w-full h-1/12 flex items-center justify-between p-4">
      <div className="min-w-2/5 h-full flex items-center">
        <div
          className={clsx(
            "flex items-center mr-3 md:hidden",
            isLight ? "text-light-text" : "text-dark-text"
          )}
        >
          <button onClick={onOpenSidebar}>
            <FaBars size={24} />
          </button>
        </div>

        {location.pathname !== "/Add-new-habit" && (
          <Link
            to="/Add-new-habit"
            className="bg-light-primary px-5 py-2 text-white font-semibold rounded-md cursor-pointer flex items-center"
          >
            <FaPlus />
            <span className="px-3">Add Habit</span>
          </Link>
        )}
      </div>
      <button
        onClick={() => onChangeTheme(isLight ? "dark" : "light")}
        className="p-2 flex items-center justify-center outline-none"
      >
        {isLight ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6 text-gray-800 hover:text-indigo-600 transition cursor-pointer"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6 text-yellow-400 hover:text-yellow-500 transition cursor-pointer"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
        )}
      </button>
    </div>
  );
};

export default Navbar;
