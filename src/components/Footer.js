import React from "react";
import projects from "../pages/Projects";
import resume from "../assets/resume.pdf";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-gray-300 pt-16 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-white/10 pb-12">
        {/* Brand Section */}
        <div>
          <h2 className="text-3xl font-light text-white tracking-tight mb-4">
            MyPortfolio
          </h2>
          <p className="text-gray-400 leading-relaxed text-sm">
            Minimal, clean and functional projects built with passion and
            precision. Explore my work and feel free to connect!
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-medium text-white mb-4 tracking-wide">
            Quick Links
          </h3>
          <ul className="space-y-3">
            <li>
              <a
                href={projects}
                className="hover:text-white transition-colors"
              >
                Projects
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-white transition-colors">
                About Me
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-white transition-colors">
                Contact
              </a>
            </li>
            <li>
              <a href={resume} target="_blank" rel="noopener noreferrer">
                Resume
              </a>
            </li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h3 className="text-lg font-medium text-white mb-4 tracking-wide">
            Connect
          </h3>
          <div className="flex gap-6">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors text-2xl"
            >
              <FaGithub />
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors text-2xl"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors text-2xl"
            >
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center pt-8 text-sm text-gray-500">
        <p>© {new Date().getFullYear()} MyPortfolio. All rights reserved.</p>
        <p className="mt-4 md:mt-0">
          Built with <span className="text-white">React</span> &{" "}
          <span className="text-white">TailwindCSS</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
