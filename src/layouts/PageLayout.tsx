import { Outlet } from "react-router";
import Sidebar from "./Sidebar";
import clsx from "clsx";
import { useContext, useState, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import Navbar from "./Navbar";

const PageLayout = () => {
  const { theme } = useContext(AppContext);
  const isLight = theme === "light";
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setSidebarOpen(false);
    }
    if (sidebarOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [sidebarOpen]);

  return (
    <div
      className={clsx(
        "w-screen h-screen grid grid-cols-1 md:grid-cols-[280px_1fr] overflow-hidden",
        isLight ? "bg-light-main-background" : "bg-dark-main-background"
      )}
    >
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex flex-col h-full overflow-hidden">
        <Navbar onOpenSidebar={() => setSidebarOpen(true)} />
        <div className="flex-1 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default PageLayout;
