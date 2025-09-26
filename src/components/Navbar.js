import React from "react";
import logo from "../assets/logo1.jpg";
import GlassSurface from "./ui/GlassSurface";

const Navbar = () => {
  return (
    <div
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 
                 overflow-hidden 
                 w-[90%] max-w-5xl h-16 sm:h-20 px-4 sm:px-8"
    >
      <GlassSurface width="100%" height="100%" borderRadius={24}>
        <div className="flex items-center justify-evenly h-full w-full">
          {/* Left Nav Links */}
          <ul className="flex items-center space-x-6 sm:space-x-10 text-gray-100 font-sans text-base sm:text-lg font-medium">
            <li className="relative group">
              <a
                href="#home"
                className="transition-colors duration-300 group-hover:text-white"
              >
                Home
                <span className="absolute left-0 bottom-[-4px] h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
            <li className="relative group">
              <a
                href="#about"
                className="transition-colors duration-300 group-hover:text-white"
              >
                About
                <span className="absolute left-0 bottom-[-4px] h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          </ul>

          {/* Logo Center */}
          <div className="flex justify-center">
            <img
              src={logo}
              alt="Logo"
              className="h-10 sm:h-12 w-auto object-contain rounded-full shadow-md"
            />
          </div>

          {/* Right Nav Links */}
          <ul className="flex items-center space-x-6 sm:space-x-10 text-gray-100 font-sans text-base sm:text-lg font-medium">
            <li className="relative group">
              <a
                href="#projects"
                className="transition-colors duration-300 group-hover:text-white"
              >
                Projects
                <span className="absolute left-0 bottom-[-4px] h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
            <li className="relative group">
              <a
                href="#contact"
                className="transition-colors duration-300 group-hover:text-white"
              >
                Contact
                <span className="absolute left-0 bottom-[-4px] h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          </ul>
        </div>
      </GlassSurface>
    </div>
  );
};

export default Navbar;
