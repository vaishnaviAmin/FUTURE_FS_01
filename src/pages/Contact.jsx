// src/components/Contact.jsx
import React, { useState } from "react";
import { Github, Linkedin, Instagram, ArrowUp, Mail } from "lucide-react";
import Lottie from "react-lottie-player";
import contactAnimation from "../assets/contact_animation.json";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! (This is a demo, no backend connected)");
    setFormData({ name: "", email: "", message: "" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="contact" className="py-20 px-6 bg-gray-900 text-white relative">
      <h2 className="text-4xl font-bold text-center mb-12">Contact Me</h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Animated Illustration */}
        <div className="flex justify-start md:justify-start -ml-8">
          <Lottie
            loop
            animationData={contactAnimation}
            play
            style={{ width: 400, height: 400 }}
            className="animate-float hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-gradient-to-br from-gray-800 to-gray-700 p-8 rounded-xl shadow-2xl border-l-4 border-purple-400 transition-transform transform hover:scale-105"
        >
          <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <Mail size={24} className="text-purple-400" /> Send me a message
          </h3>

          <label className="block mb-4">
            Name
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full mt-2 p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:border-purple-400 focus:outline-none transition-colors"
              required
            />
          </label>

          <label className="block mb-4">
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              className="w-full mt-2 p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:border-purple-400 focus:outline-none transition-colors"
              required
            />
          </label>

          <label className="block mb-6">
            Message
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              rows="6"
              className="w-full mt-2 p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:border-purple-400 focus:outline-none transition-colors"
              required
            />
          </label>

          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 rounded-lg shadow-md transition-colors duration-300"
          >
            Send Message
          </button>

          {/* Social Links */}
          <div className="flex flex-col mt-6 space-y-4 md:space-y-0 md:flex-row md:space-x-6 text-purple-400 justify-center">
            <a
              href="https://github.com/vaishnaviAmin"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Github size={28} /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/vaishnavi-amin-119a82294"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Linkedin size={28} /> LinkedIn
            </a>
            <a
              href="https://www.instagram.com/vaishnaviamin8?igsh=czMxdHFwdGxycXcx"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Instagram size={28} /> Instagram
            </a>
          </div>
        </form>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 bg-purple-600 hover:bg-purple-500 text-white p-3 rounded-full shadow-lg transition-colors duration-300"
      >
        <ArrowUp size={24} />
      </button>
    </section>
  );
}
