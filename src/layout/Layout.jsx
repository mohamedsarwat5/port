
import { Outlet, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import useTheme from "../hooks/useTheme";

export default function Layout() {
  const [dark, setDark] = useTheme();

  const linkStyle = ({ isActive }) =>
    isActive ? "text-primary font-semibold" : "hover:text-primary transition";

  return (
    <div className="min-h-screen flex flex-col">
      <header className="p-6 flex justify-between items-center backdrop-blur-md">
        <h1 className="font-bold text-xl">Portfolio</h1>
        <nav className="flex gap-6">
          <NavLink to="/" className={linkStyle}>Home</NavLink>
          <NavLink to="/projects" className={linkStyle}>Projects</NavLink>
          <NavLink to="/contact" className={linkStyle}>Contact</NavLink>
        </nav>
        <button
          onClick={() => setDark(!dark)}
          className="px-4 py-2 rounded-xl bg-primary text-white hover:scale-105 transition"
        >
          {dark ? "Light" : "Dark"}
        </button>
      </header>

      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex-1 px-6 py-10 max-w-6xl mx-auto w-full"
      >
        <Outlet />
      </motion.main>

      <footer className="p-6 text-center opacity-70">
        © 2026 Your Name
      </footer>
    </div>
  );
}
