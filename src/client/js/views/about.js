"use strict";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText, ScrollTrigger);

const About = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      SplitText.create(".about__text", {
        type: "lines",
        autoSplit: true,
        reduceWhiteSpace: false,

        onSplit(self) {
          return gsap.from(self.lines, {
            duration: 0.8,
            y: 10,
            autoAlpha: 0,
            stagger: 0.15,
            scrollTrigger: {
              trigger: self.elements[0],
              start: "top 85%",
            },
          });
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="about-container" id="about" ref={containerRef}>
      <div>
        <p className="about__text">
          <strong>
            I have five years of commercial experience building clean,
            user-focused websites and web applications within a digital agency
            environment.
          </strong>
          <br />
          <br />
          I've worked closely with designers, developers, and project managers
          to deliver high-quality websites for a range of clients. Alongside
          development, I also regularly test usability to identify opportunities
          to enhance the overall user experience.
          <br />
          <br />
          My specialisation in front-end development has allowed me to explore
          my creative side, something that has always resonated with me. I take
          pride in the finer details, and enjoy going beyond the expected to
          create experiences that are not only intuitive and enjoyable to use,
          but also have a little something extra that makes them memorable.
        </p>
      </div>
    </section>
  );
};

export default About;
