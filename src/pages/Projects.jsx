// src/components/Projects.jsx
import React from "react";
import { 
  SiReact, 
  SiNodedotjs, 
  SiMongodb, 
  SiTailwindcss, 
  SiExpress, 
  SiPython,
  SiTensorflow
} from "react-icons/si";

import taskManagerImg from "../assets/task_manager.png";
import ecommerceImg from "../assets/ecommerce.png";
import skinAnalyzerImg from "../assets/skin_analyzer.png";

const projects = [
  {
    title: "Task Management App",
    description: "A professional task management web application built with ReactJS, NodeJS, and MongoDB. Users can create, update, and track tasks, set deadlines, and categorize projects. Designed for productivity, team collaboration, and real-world project management.",
    tech: ["ReactJS", "NodeJS", "MongoDB", "TailwindCSS"],
    icons: [<SiReact size={25} color="#61DAFB"/>, <SiNodedotjs size={25} color="#339933"/>, <SiMongodb size={25} color="#47A248"/>, <SiTailwindcss size={25} color="#38B2AC"/>],
    image: taskManagerImg,
  },
  {
    title: "E-commerce App",
    description: "A full-stack e-commerce application using the MERN stack (MongoDB, Express, React, NodeJS). It supports user authentication, product catalog, shopping cart, order management, and payment integration. Designed for seamless user experience and scalability.",
    tech: ["MERN", "MongoDB", "Express", "ReactJS", "NodeJS"],
    icons: [<SiMongodb size={25} color="#47A248"/>, <SiExpress size={25} color="#000000"/>, <SiReact size={25} color="#61DAFB"/>, <SiNodedotjs size={25} color="#339933"/>],
    image: ecommerceImg,
  },
  {
    title: "Skin Condition Analyzer",
    description: "A web application that leverages AI and machine learning to analyze skin conditions from uploaded images. It provides personalized suggestions and care routines to users. Built to help users monitor skin health and understand potential issues quickly.",
    tech: ["ReactJS", "Python", "TensorFlow"],
    icons: [<SiReact size={25} color="#61DAFB"/>, <SiPython size={25} color="#3776AB"/>, <SiTensorflow size={25} color="#FF6F00"/>],
    image: skinAnalyzerImg,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 bg-gray-800 text-white">
      <h2 className="text-4xl font-bold text-center mb-12">Projects</h2>
      <div className="max-w-6xl mx-auto grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-gray-900 rounded-lg shadow-lg hover:scale-105 transition-transform duration-300 overflow-hidden"
          >
            {/* Project Image */}
            {project.image && (
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
            )}
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-4">{project.title}</h3>
              <p className="text-gray-300 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {project.icons.map((icon, idx) => (
                  <div key={idx} className="flex items-center gap-1 bg-gray-700 px-3 py-1 rounded-full text-sm">
                    {icon} <span>{project.tech[idx]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
