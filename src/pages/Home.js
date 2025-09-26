import React, { useEffect, useState, useRef } from "react";
import SplitText from "../components/ui/SplitText";
import ShinyText from "../components/ui/ShinyText";
import { Component as EtherealShadow } from "../components/ui/ethereal-shadow.tsx";
import GradualBlur from "../components/ui/GradualBlur";

function useScrollReveal(threshold = 0.2) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Don't unobserve here if you want it to hide again
          // if (ref.current) observer.unobserve(ref.current);
        } else {
          setIsVisible(false); // Add this to track when it's not visible
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
}
const ScrollDownIcon = ({ heroVisible, introVisible }) => {
  const scrollToIntro = () => {
    const introSection = document.getElementById("intro-section");
    if (introSection) {
      introSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className={`fixed bottom-8 inset-x-0 flex justify-center z-20 transition-opacity duration-500 ${
        heroVisible && !introVisible // Only show if hero is visible and intro is not
          ? "opacity-100 animate-bounce"
          : "opacity-0 pointer-events-none"
      }`}
    >
      <button
        onClick={scrollToIntro}
        className="text-gray-300 hover:text-white transition-all duration-300 group"
        aria-label="Scroll down"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 group-hover:scale-110 transition-transform duration-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
    </div>
  );
};

function Home() {
  const [heroRef, heroVisible] = useScrollReveal(0.5);

  const [introRef, introVisible] = useScrollReveal(0.3);

  return (
    <div className="relative w-full min-h-screen bg-[#0a0a0a] text-white font-sans overflow-x-hidden">
      {/* Ethereal Background */}
      <div className="fixed inset-0 z-0">
        <EtherealShadow
          color="rgba(128, 128, 128, 1)"
          animation={{ scale: 100, speed: 90 }}
          noise={{ opacity: 1, scale: 1.2 }}
          sizing="fill"
        />
      </div>
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative z-10 flex flex-col items-center justify-center text-center px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 min-h-screen pt-[80px]"
      >
        <div className="w-full max-w-6xl mx-auto">
          <SplitText
            tag="h1"
            text="Where Vision Meets Digital Reality"
            className={`p-3  font-extrabold leading-tight tracking-tight transition-all duration-1000
               text-[clamp(1.8rem,6vw,4rem)]
               sm:text-[clamp(2.2rem,7vw,4.5rem)]
               md:text-[clamp(2.5rem,8vw,5rem)]
               lg:text-[clamp(3rem,9vw,5.5rem)]
               text-white break-words
               ${
                 heroVisible
                   ? "opacity-100 translate-y-0"
                   : "opacity-0 translate-y-12"
               }
             `}
            ease="elastic.out(1, 0.3)"
            delay={0.1}
            duration={3}
            splitType="words"
            from={{ opacity: 0, y: 60 }}
            to={{ opacity: 1, y: 0 }}
          />

          <p
            className={`mt-6 md:mt-8 text-gray-300 font-light leading-relaxed max-w-4xl mx-auto
               text-[clamp(0.9rem,2vw,1.1rem)]
               sm:text-[clamp(1rem,2.5vw,1.2rem)]
               md:text-[clamp(1.1rem,3vw,1.3rem)]
               lg:text-[clamp(1.2rem,3.5vw,1.4rem)]
               transition-all duration-1000 delay-300
               ${
                 heroVisible
                   ? "opacity-100 translate-y-0"
                   : "opacity-0 translate-y-8"
               }
             `}
          >
            Crafting digital experiences that blend aesthetic elegance with
            technical precision. Each creation is a symphony of clean code,
            intuitive design, and seamless functionality - transforming ideas
            into immersive digital journeys that captivate and convert.
          </p>
        </div>
      </section>

      {/* Scroll Down Icon: only visible if heroVisible */}
      <ScrollDownIcon heroVisible={heroVisible} introVisible={introVisible} />

      <section
        id="intro-section"
        ref={introRef}
        className="relative z-10 flex flex-col items-center justify-center text-center px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 py-16 md:py-20 min-h-screen"
      >
        <div className="max-w-6xl space-y-8 md:space-y-12">
          <SplitText
            tag="h2"
            text="Architecting Digital Masterpieces"
            className={`p-5  font-bold text-gray-200 leading-tight tracking-tight
              text-[clamp(1.4rem,5vw,2.2rem)]
              sm:text-[clamp(1.6rem,6vw,2.8rem)]
              md:text-[clamp(1.8rem,7vw,3.2rem)]
              transition-all duration-1000
              ${
                introVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }
            `}
            ease="elastic.out(1, 0.3)"
            delay={0.1}
            duration={3}
            splitType="words"
            from={{ opacity: 0, y: 60 }}
            to={{ opacity: 1, y: 0 }}
          />

          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div
              className={`space-y-4 md:space-y-6 text-left transition-all duration-1000 delay-200
                ${
                  introVisible
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-8"
                }
              `}
            >
              <p className="text-gray-400 font-light leading-relaxed text-base md:text-lg">
                In the realm of digital creation, I serve as both architect and
                artist— weaving together the threads of innovative design and
                robust engineering to construct experiences that resonate deeply
                with users.
              </p>

              <p className="text-gray-400 font-light leading-relaxed text-base md:text-lg">
                Every pixel is placed with purpose, every interaction designed
                with intention. The result? Digital environments that don't just
                function flawlessly, but inspire emotion and drive meaningful
                engagement.
              </p>
            </div>

            <div
              className={`space-y-4 transition-all duration-1000 delay-400
                ${
                  introVisible
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 translate-x-8"
                }
              `}
            >
              <div className="p-4 md:p-6 rounded-xl md:rounded-2xl bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm border border-gray-700/30">
                <h3 className="font-semibold text-gray-200 mb-2 text-sm md:text-base">
                  Digital Alchemy
                </h3>
                <p className="text-gray-400 text-xs md:text-sm font-light">
                  Transforming abstract concepts into tangible digital
                  experiences
                </p>
              </div>

              <div className="p-4 md:p-6 rounded-xl md:rounded-2xl bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm border border-gray-700/30">
                <h3 className="font-semibold text-gray-200 mb-2 text-sm md:text-base">
                  Precision Engineering
                </h3>
                <p className="text-gray-400 text-xs md:text-sm font-light">
                  Code crafted with meticulous attention to performance and
                  elegance
                </p>
              </div>
            </div>
          </div>

          {/* Shiny Expertise */}
          <div
            className={`transition-all duration-1000 delay-600 ${
              introVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <ShinyText
              tag="p"
              text="Digital Strategy · Interface Alchemy · Experience Architecture · Brand Symphony"
              speed={5}
              className="text-transparent text-[clamp(0.8rem,2vw,1rem)] md:text-[clamp(0.9rem,2.5vw,1.1rem)] font-medium mt-6 md:mt-8 tracking-wide px-4"
            />
          </div>

          {/* Enhanced CTA Buttons */}
          <div
            className={`mt-8 md:mt-12 flex flex-col sm:flex-row gap-4 md:gap-6 justify-center transition-all duration-1000 delay-800 ${
              introVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <button className="group px-6 py-3 md:px-10 md:py-4 rounded-xl md:rounded-2xl bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 text-white font-semibold text-sm md:text-lg shadow-2xl hover:shadow-gray-900/50 transition-all duration-300 transform hover:scale-105 hover:from-gray-700 hover:to-gray-600">
              <span className="flex items-center gap-2">
                Explore My Portfolio
                <svg
                  className="w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </span>
            </button>

            <button className="group px-6 py-3 md:px-10 md:py-4 rounded-xl md:rounded-2xl bg-gradient-to-r from-gray-900 to-gray-800 text-white font-semibold text-sm md:text-lg border border-gray-700 hover:border-gray-500 shadow-2xl hover:shadow-gray-900/30 transition-all duration-300 transform hover:scale-105">
              <span className="flex items-center gap-2">
                Begin Our Journey
                <svg
                  className="w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </span>
            </button>
          </div>
        </div>

        {/* Enhanced Blur Footer */}
        <GradualBlur
          preset="footer"
          target="page"
          position="bottom"
          height="6rem md:8rem"
          curve="bezier"
          strength={3}
          divCount={8}
          exponential={true}
          opacity={1}
          className="pointer-events-none"
          style={{ zIndex: 10 }}
        />
      </section>
    </div>
  );
}

export default Home;
