import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="relative py-20 bg-gray-950 text-gray-200">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        {/* Header */}
        <h2 className="text-4xl md:text-5xl font-light text-white mb-4 tracking-tight">
          Contact Me
        </h2>
        <p className="text-base md:text-lg text-gray-400 mb-12 leading-relaxed font-light">
          I’d love to hear from you. Whether it’s a project, a collaboration, or
          just a quick hello — feel free to reach out.
        </p>

        <form
          action="https://formspree.io/f/xkgqgekk"
          method="POST"
          className="space-y-5"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-400"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-400"
          />
          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            required
            className="w-full px-4 py-3 rounded-lg bg-gray-900 border border-gray-700 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-400"
          ></textarea>
          <button
            type="submit"
            className="w-full px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white font-medium rounded-lg transition-colors duration-300"
          >
            Send Message
          </button>
        </form>

        {/* Socials */}
        <div className="mt-10 flex justify-center gap-6 text-gray-500 text-sm">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition"
          >
            LinkedIn
          </a>
          <a
            href="mailto:youremail@example.com"
            className="hover:text-gray-300 transition"
          >
            Email
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
