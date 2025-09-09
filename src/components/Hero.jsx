// src/components/Hero.jsx
import React from "react";
import profilePic from "../assets/profilee.jpg"; 
import resume from "../assets/resume.pdf";

export default function Hero({ id }) {
  return (
    <section
      id={id}
      className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gray-900 text-white px-6 md:px-20 relative"
    >
      {/* Profile Picture with Gradient Ring */}
      <div className="relative mb-6 md:mb-0 md:mr-12 flex-shrink-0">
        <div className="w-44 h-44 md:w-64 md:h-64 rounded-full p-1 bg-gradient-to-tr from-purple-500 via-pink-500 to-yellow-500">
          <div className="w-full h-full rounded-full overflow-hidden border-4 border-gray-900">
            <img
              src={profilePic}
              alt="Profile Pic"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Intro Text */}
      <div className="text-center md:text-left max-w-xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Hi, I'm <span className="text-purple-400">Vaishnavi Amin</span>
        </h1>
        <p className="text-gray-300 mb-6 leading-relaxed">
          I build interactive web experiences with React, TailwindCSS, and
          modern web technologies. Passionate about creating beautiful,
          functional, and responsive websites.
        </p>
        <a
          href={resume}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white font-semibold rounded-lg shadow-md transition"
        >
          View My Resume
        </a>
      </div>

      {/* Scroll Down Arrow */}
      <div className="absolute bottom-8 flex justify-center w-full">
        <a href="#about" className="animate-bounce text-purple-400 text-2xl">
          ↓
        </a>
      </div>
    </section>
  );
}
