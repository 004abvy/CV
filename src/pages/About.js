import React, { useRef, useEffect } from "react";
import "./About.css";
import arrow from "../assets/arrow.png";
import GlassSurface from "../components/ui/GlassSurface";

const About = () => {
  const parallaxRef = useRef(null);
  const sectionRef = useRef(null);
  const contentRefs = useRef([]);

  useEffect(() => {
    // Parallax scroll
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.3;
        parallaxRef.current.style.transform = `translateY(${rate}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);

    // IntersectionObserver for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (entry.isIntersecting) {
            el.classList.add("animate-in");
          } else {
            el.classList.remove("animate-in"); // Allows animation every time it enters viewport
          }
        });
      },
      {
        threshold: 0.1,
      }
    );

    // Select all animatable elements
    contentRefs.current = Array.from(
      document.querySelectorAll(".animate-on-scroll")
    );

    contentRefs.current.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", handleScroll);
      contentRefs.current.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <section className="about" ref={sectionRef}>
      <div ref={parallaxRef} className="parallax-bg"></div>

      <div className="content">
        {/* Top Section */}
        <div className="top">
          <div className="one">
            <div className="a animate-on-scroll animation-delay-100">
              <h1>ABDULLAH</h1>
            </div>
            <div className="b">
              <div className="c animate-on-scroll animation-delay-200">
                <h1>NADEEM</h1>
                <h2>Front End Developer</h2>
              </div>
              <div className="d animate-on-scroll animation-delay-300">
                <h3>EDUCATION</h3>
                <p>
                  Bachelor In Computer Sciences,
                  <br />
                  Department of Robotics &<br />
                  Machines
                </p>
              </div>
            </div>
          </div>
          <div className="two animate-on-scroll animation-delay-400">
           <h1> WEB-DEVELOPER</h1>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="bottom">
          <div className="three">
            <div className="animate-on-scroll fade-in-right animation-delay-500">
              <GlassSurface
                width={500}
                height={400}
                borderRadius={24}
                className="eglass"
              >
                <div className="e">
                  <h1>CREATIVE DNA</h1>
                  <h2>
                    15+ <span className="no-inherit">Clients</span>
                  </h2>
                  <h2>
                    1+ <span className="no-inherit">Years</span>
                  </h2>
                  <h2>
                    One{" "}
                    <span className="no-inherit">obsessive visual mind.</span>
                  </h2>
                  <p>
                    I'm an artist who found home in advertising, crafting
                    campaigns
                    <br />
                    Team leadership
                    <br />
                    that blur the lines between direction, digital art, and
                    <br />
                    Retouching
                    <br />
                    real-world storytelling. I play with light, shape ideas, and
                    now using AI to take creativity even further.
                  </p>
                </div>
              </GlassSurface>
            </div>

            <div className="f animate-on-scroll animation-delay-600">
              <div className="topf">
                <div className="left">
                  <img
                    className="h-28"
                    src="https://images-platform.99static.com//sadxxV7P3vjDus8EbkHBIXm8l6o=/0x0:1969x1969/fit-in/500x500/99designs-contests-attachments/100/100102/attachment_100102190"
                    alt="Portfolio"
                  />
                </div>
                <div className="right">
                  <div className="text">
                    <h2>PORTFOLIO</h2>
                    <p>Click my world</p>
                  </div>
                  <div className="arrow">
                    <img className="h-10" src={arrow} alt="arrow" />
                  </div>
                </div>
              </div>
              <div className="bottomf">
                <a href="#">
                  https://www.behance.net//abdullahnadeem
                </a>
              </div>
            </div>

            <div className="animate-on-scroll fade-in-left animation-delay-700">
              <GlassSurface
                width={350}
                height={300}
                borderRadius={24}
                className="eglass2"
              >
                <div className="g">
                  <h1>
                    MEGA<span className="clients">CLIENTS</span>
                  </h1>
                  <div className="brand-logos">
                    <img
                      src="https://reallygooddesigns.com/wp-content/uploads/2022/12/Famous-Beverage-Logos-Fanta.jpg"
                      alt="Brand 1"
                    />
                    <img
                      src="https://assets.hongkiat.com/uploads/logo-evolution/shell-today.jpg"
                      alt="Brand 2"
                    />
                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5QtiLzF7zvHqxS9GvUQSDaroS5xQzlmnN9g&s"
                      alt="Brand 3"
                    />
                    <img
                      src="https://media.designrush.com/inspiration_images/732076/conversions/Louis-Vuitton-Logo-SVG-desktop.jpg"
                      alt="Brand 4"
                    />
                  </div>
                </div>
              </GlassSurface>
            </div>

            <div className="h animate-on-scroll animation-delay-800">
              {/* Contact Info */}
              <div className="gmail">
                <div className="logogmail">
                  <img
                    src="https://i.pinimg.com/736x/88/e1/4c/88e14cc7e7fcbb0e0e09de26cec86c61.jpg"
                    alt="GMAIL"
                  />
                  <p>abvy7661@gmail.com</p>
                </div>
              </div>
              <div className="phone">
                <div className="logophone">
                  <img
                    src="https://img.freepik.com/free-psd/whatsapp-call-icon-psd-editable_314999-3666.jpg"
                    alt="PHONE"
                  />
                  <p>0318-8164861</p>
                </div>
              </div>
              <div className="location">
                <div className="logolocation">
                  <img
                    src="https://img.freepik.com/free-vector/location_53876-25530.jpg"
                    alt="LOCATION"
                  />
                  <p>Lahore, Pakistan</p>
                </div>
              </div>
            </div>
          </div>

          <div className="four">
            <div className="i animate-on-scroll animation-delay-900">
              <h1>SKILLS</h1>
              <p>HTML</p>
              <p>BACHELORNRRN</p>
              <p>CHARLIE</p>
              <p>DIDDY</p>
              <p>ELEPHANT</p>
              <p>FLOOF</p>
              <p>GROSS</p>
              <p>HEN</p>
              <p>ITALY</p>
              <p>JAGUAR</p>
            </div>

            <div className="j animate-on-scroll animation-delay-1000">
              <h1>CREATIVE JOURNEY</h1>
              <div className="sixa">
                <h2 className="l1">SENIOR ART DIRECTOR</h2>
                <p className="l2">Fuse Integrated-Riyadh, Saudi Arabia</p>
                <p className="l3">MAY 2024-Present (Full-Time/Remote)</p>
              </div>
              <div className="sixb">
                <h2 className="l1">SENIOR ART DIRECTOR</h2>
                <p className="l2">Fuse Integrated-Riyadh, Saudi Arabia</p>
                <p className="l3">MAY 2024-Present (Full-Time/Remote)</p>
              </div>
              <div className="sixc">
                <h2 className="l1">SENIOR ART DIRECTOR</h2>
                <p className="l2">Fuse Integrated-Riyadh, Saudi Arabia</p>
                <p className="l3">MAY 2024-Present (Full-Time/Remote)</p>
              </div>
              <div className="sixd">
                <h2 className="l1">SENIOR ART DIRECTOR</h2>
                <p className="l2">Fuse Integrated-Riyadh, Saudi Arabia</p>
                <p className="l3">MAY 2024-Present (Full-Time/Remote)</p>
              </div>
              <div className="sixg">
                <ul>
                  <li>
                    Senior Graphic Designer <br />
                    <span>MAY 2024-Present (Full-Time/Remote)</span>
                  </li>
                  <li>
                    Graphic Designer <br />
                    <span>MAY 2024-Present (Full-Time/Remote)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
