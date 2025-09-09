// src/pages/About.jsx
import React from "react";
import { 
  SiC,
  SiJavascript, 
  SiReact,
  SiNodedotjs,
  SiTailwindcss, 
  SiHtml5,
  SiCss3, 
  SiMongodb, 
  SiGithub, 
  SiFigma,
  SiPostman 
} from "react-icons/si";
import { DiJava } from "react-icons/di"; 
import { VscCode } from "react-icons/vsc";

import profilePic from "../assets/profile.png"; 
export default function About({ id }) {
  const skills = [
    { name: "C", icon: <SiC size={50} color="#00599C" /> },
    { name: "Java", icon: <DiJava size={50} color="#f89820" /> },
    { name: "JavaScript", icon: <SiJavascript size={50} color="#F7DF1E" /> },
    { name: "ReactJS", icon: <SiReact size={50} color="#61DAFB" /> },
    { name: "NodeJS", icon: <SiNodedotjs size={50} color="#339933" /> },
    { name: "MongoDB", icon: <SiMongodb size={50} color="#47A248" /> },
    { name: "HTML", icon: <SiHtml5 size={50} color="#E34F26" /> },
    { name: "CSS", icon: <SiCss3 size={50} color="#1572B6" /> },
    { name: "Tailwind", icon: <SiTailwindcss size={50} color="#38B2AC" /> },
  ];

  const tools = [
    { name: "VS Code", icon: <VscCode size={50} color="#007ACC" /> },
    { name: "GitHub", icon: <SiGithub size={50} color="#181717" /> },
    { name: "Figma", icon: <SiFigma size={50} color="#F24E1E" /> },
    { name: "Postman", icon: <SiPostman size={50} color="#FF6C37" /> },
  ];

  return (
    <section id={id} className="min-h-screen bg-gray-900 text-white py-20 px-6">
      {/* About Me */}
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-5xl font-bold mb-6">
          Know Who <span className="text-purple-400">I'M</span>
        </h2>
        <p className="text-xl leading-relaxed text-gray-300 max-w-3xl mx-auto">
          Hi Everyone, I am <span className="text-purple-400 font-semibold">Vaishnavi Amin</span> from India.  
          I am a passionate developer with experience in building modern web applications.  
          I love working with <span className="text-purple-400">MERN stack</span> and creating interactive designs.
        </p>

        {/* Profile + Text Side by Side */}
        <div className="flex flex-col md:flex-row items-center justify-center mt-12 gap-12">
          {/* Text Content */}
          <div className="md:w-1/2 text-left space-y-4">
            <p>⚡ I enjoy coding, learning new technologies, and solving real-world problems.  
           I love collaborating in teams and sharing knowledge to build better solutions.  
           Apart from coding, I am passionate about travelling, exploring new cultures, and photography.  
           I enjoy experimenting with UI/UX designs and creating intuitive, user-friendly web applications.  
           I am always eager to learn AI, machine learning, and innovative technologies that can make a positive impact.</p>
          </div>

          {/* Profile Image */}
          <div className="md:w-1/3 flex justify-center">
            <img
              src={profilePic}
              alt="Profile"
              className="w-72 h-72 object-cover rounded-full shadow-lg border-4 border-purple-400"
            />
          </div>
        </div>
      </div>

      {/* Professional Skills */}
      <div className="max-w-5xl mx-auto mt-20">
        <h3 className="text-4xl font-bold text-center mb-10">
          Professional <span className="text-purple-400">Skills</span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 justify-items-center">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="flex flex-col items-center justify-center bg-gray-800 p-6 rounded-2xl shadow-md hover:scale-105 transform transition duration-300"
            >
              {skill.icon}
              <span className="mt-3 text-lg font-medium">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tools */}
      <div className="max-w-5xl mx-auto mt-20">
        <h3 className="text-4xl font-bold text-center mb-10">
          <span className="text-purple-400">Tools</span> I Use
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 justify-items-center">
          {tools.map((tool) => (
            <div
              key={tool.name}
              className="flex flex-col items-center justify-center bg-gray-800 p-6 rounded-2xl shadow-md hover:scale-105 transform transition duration-300"
            >
              {tool.icon}
              <span className="mt-3 text-lg font-medium">{tool.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
