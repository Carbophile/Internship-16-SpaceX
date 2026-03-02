import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";

export const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-16">
        <Outlet />
      </main>
      <footer className="py-8 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} SpaceX Mission Control
      </footer>
    </div>
  );
};
