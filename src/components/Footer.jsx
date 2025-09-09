import React from "react";
import { Github, Linkedin, Instagram, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-gray-900 text-white py-6 mt-12 border-t border-gray-700">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-6">
        {/* Social Icons */}
        <div className="flex space-x-4 mb-4 md:mb-0">
          <a
            href="https://github.com/vaishnaviAmin"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-purple-400"
          >
            <Github size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/vaishnavi-amin-119a82294"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-purple-400"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="https://www.instagram.com/vaishnaviamin8?igsh=czMxdHFwdGxycXcx"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-purple-400"
          >
            <Instagram size={24} />
          </a>
        </div>

        {/* Scroll to top */}
        <button
          onClick={scrollToTop}
          className="flex items-center space-x-1 hover:text-purple-400"
        >
          <ArrowUp size={20} />
          <span>Top</span>
        </button>
      </div>

      <div className="text-center mt-4 text-gray-400">
        &copy; {new Date().getFullYear()} Vaishnavi Amin. All rights reserved.
      </div>
    </footer>
  );
}
