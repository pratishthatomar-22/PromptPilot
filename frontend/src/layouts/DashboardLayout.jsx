
import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const DashboardLayout = () => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div
      className={`flex min-h-screen ${
        theme === "light" ? "light-theme" : "bg-[#0F0F19]"
      }`}
    >
      <Sidebar />

      <main className="w-full p-4 sm:p-6 lg:p-8">
        <Outlet context={{ theme, setTheme }} />
      </main>
    </div>
  );
};

export default DashboardLayout;
