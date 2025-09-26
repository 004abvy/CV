import React, { useState } from "react";

import web1 from "../assets/webd.png";
import web2 from "../assets/webp.png";
import web3 from "../assets/webpr.png";
import game1 from "../assets/game1.jpeg";
import game2 from "../assets/game2.webp";
import python1 from "../assets/sign-py.jpg";
import python2 from "../assets/med-py.jpg";

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState(null);

  const sections = [
    {
      title: "Website Projects",
      subtitle:
        "Clean, responsive websites with a focus on simplicity and usability.",
      category: "web",
      projects: [
        {
          id: 1,
          title: "Donut Website",
          description:
            "An interactive Donut Website with subtle animations, responsive design, and minimal structure.",
          tags: ["HTML", "CSS", "JavaScript"],
          link: "https://004abvy.github.io/donut-webpage/",
          image: web1,
        },
        {
          id: 2,
          title: "Portfolio Website",
          description:
            "A portfolio built with React and Tailwind CSS. Minimal UI, smooth scrolling, and well-structured sections.",
          tags: ["React", "Tailwind"],
          link: "https://004abvy.github.io/Websites/Plant-Shop/",
          image: web2,
        },
        {
          id: 3,
          title: "3D Website",
          description:
            "A simple yet functional e-commerce platform with cart functionality and a clean layout.",
          tags: ["JavaScript", "Cart"],
          link: "https://004abvy.github.io/Websites/3D-Website/",
          image: web3,
        },
      ],
    },
    {
      title: "Python Projects",
      subtitle:
        "Simple yet practical Python projects built with clarity and precision.",
      category: "python",
      projects: [
        {
          id: 4,
          title: "Sign Language Detector",
          description:
            "A sign language detector using computer vision and ML. Real-time, lightweight, and straightforward.",
          tags: ["OpenCV", "TensorFlow"],
          link: "https://examplepython1.com",
          image: python1,
        },
        {
          id: 5,
          title: "Disease Identifier",
          description:
            "An AI-based identifier that predicts plant and human diseases. Minimal interface, reliable results.",
          tags: ["Scikit-learn", "Streamlit"],
          link: "https://examplepython2.com",
          image: python2,
        },
      ],
    },
    {
      title: "Game Projects",
      subtitle:
        "Small, minimal games that focus on functionality and user interaction.",
      category: "games",
      projects: [
        {
          id: 6,
          title: "Flappy Bird Game",
          description:
            "A Flappy Bird remake with smooth physics and a basic scoring system.",
          tags: ["JavaScript", "Canvas"],
          link: "https://examplegame1.com",
          image: game1,
        },
        {
          id: 7,
          title: "2D Car Game",
          description:
            "A simple 2D car racing game with controls and basic physics simulation.",
          tags: ["Python", "Pygame"],
          link: "https://examplegame2.com",
          image: game2,
        },
      ],
    },
  ];

  const handleHover = (id) => setHoveredProject(id);
  const handleLeave = () => setHoveredProject(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 text-gray-100">
      <div className="container mx-auto px-6 py-20 max-w-7xl">
        {sections.map((section, si) => (
          <div key={si} className="mb-32 last:mb-0">
            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="text-5xl md:text-6xl font-light text-white mb-6 tracking-tight">
                {section.title}
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed font-light">
                {section.subtitle}
              </p>
            </div>

            {/* Projects - Now in Column Layout */}
            <div className="grid grid-cols-1 gap-12">
              {section.projects.map((proj, i) => (
                <div
                  key={proj.id}
                  className="relative z-10 group"
                  onMouseEnter={() => handleHover(proj.id)}
                  onMouseLeave={handleLeave}
                >
                  {/* Project Card */}
                  <div className="flex flex-col lg:flex-row bg-white/[0.03] rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500">
                    {/* Project Image */}
                    {/* Project Image */}
                    <div className="w-full lg:w-2/5 relative overflow-hidden">
                      <div className="relative aspect-video">
                        {" "}
                        {/* uniform 16:9 ratio */}
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className={`w-full h-full object-cover transition-transform duration-700 ${
                            hoveredProject === proj.id
                              ? "scale-105"
                              : "scale-100"
                          }`}
                        />
                        {/* Hover Overlay */}
                        <div
                          className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent z-30 flex items-center justify-center transition-opacity duration-500 ${
                            hoveredProject === proj.id
                              ? "opacity-100"
                              : "opacity-0"
                          }`}
                        >
                          <a
                            href={proj.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm tracking-wide uppercase text-gray-200 hover:text-white transition"
                          >
                            View Live Project →
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Project Details */}
                    <div className="w-full lg:w-3/5 p-8 lg:p-12">
                      <div className="h-full flex flex-col justify-center">
                        <h3 className="text-2xl md:text-3xl font-light text-white mb-4 tracking-tight">
                          {proj.title}
                        </h3>
                        <p className="text-gray-400 text-base leading-relaxed mb-6 font-light">
                          {proj.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-8">
                          {proj.tags.map((tag, ti) => (
                            <span
                              key={ti}
                              className="px-3 py-1.5 bg-white/[0.06] rounded-full text-sm text-gray-300 font-light"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <a
                          href={proj.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-gray-300 hover:text-white transition-colors duration-300 font-medium text-sm"
                        >
                          Explore Project
                          <svg
                            className="w-4 h-4 ml-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
