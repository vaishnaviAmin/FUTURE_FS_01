// src/components/Navbar.jsx
import React from "react";
import useScrollSpy from "../hooks/useScrollSpy";

export default function Navbar() {
  const activeId = useScrollSpy({
    sectionIds: ["home", "about", "projects", "contact"],
    offsetPx: -100,
  });

  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-900 text-white p-4 shadow-lg z-50">
      <ul className="flex justify-center space-x-6">
        <li>
          <a
            href="#home"
            className={`hover:text-purple-400 ${
              activeId === "home" ? "text-purple-400 border-b-2 border-purple-400" : ""
            }`}
          >
            Home
          </a>
        </li>
        <li>
          <a
            href="#about"
            className={`hover:text-purple-400 ${
              activeId === "about" ? "text-purple-400 border-b-2 border-purple-400" : ""
            }`}
          >
            About
          </a>
        </li>
        <li>
          <a
            href="#projects"
            className={`hover:text-purple-400 ${
              activeId === "projects" ? "text-purple-400 border-b-2 border-purple-400" : ""
            }`}
          >
            Projects
          </a>
        </li>
        <li>
          <a
            href="#contact"
            className={`hover:text-purple-400 ${
              activeId === "contact" ? "text-purple-400 border-b-2 border-purple-400" : ""
            }`}
          >
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}
