import React, { useState, useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes, FaBitcoin } from "react-icons/fa";
import ThemeToggle from "./ThemeToggle";
import { ThemeContext } from "../context/ThemeContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { isDark } = useContext(ThemeContext);

  const navLinks = [
    { name: "Dashboard", path: "/" },
    { name: "Watchlist", path: "/watchlist" },
    { name: "News", path: "/news" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      style={{
        backgroundColor: isDark ? "#1E293B" : "#ffffff",
        borderBottom: `1px solid ${isDark ? "#334155" : "#e5e7eb"}`,
      }}
      className="sticky top-0 z-50 shadow-sm transition-colors duration-300"
    >
      <div className="max-w-[1800px] mx-auto px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 text-2xl font-bold">
            <div className="bg-gradient-to-r from-purple-600 to-violet-600 p-2 rounded-lg">
              <FaBitcoin className="text-white text-xl" />
            </div>
            <span className="bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
              CryptoTracker
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  color: isActive(link.path)
                    ? "#9333ea"
                    : isDark
                    ? "#d1d5db"
                    : "#4b5563",
                }}
                className="font-medium transition-colors hover:text-purple-600 text-lg"
              >
                {link.name}
              </Link>
            ))}
            <ThemeToggle />
          </div>

          <div className="md:hidden flex items-center gap-4">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              style={{ color: isDark ? "#d1d5db" : "#4b5563" }}
              className="text-2xl"
            >
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div
            style={{
              borderTop: `1px solid ${isDark ? "#334155" : "#e5e7eb"}`,
            }}
            className="md:hidden py-4 space-y-3"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                style={{
                  color: isActive(link.path)
                    ? "#9333ea"
                    : isDark
                    ? "#d1d5db"
                    : "#4b5563",
                }}
                className="block py-2 font-medium transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
