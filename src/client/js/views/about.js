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
      SplitText.create(".aboutText", {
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
        <p className="aboutText">
          <strong>I have 5 years of commercial experience building clean, user-focused websites and web applications within a digital agency environment, alongside recent design portfolio.</strong>
          <br />
          <br />
          I've worked closely with designers, developers, and project managers to deliver high-quality websites for a range of clients. Alongside development, I regularly test usability and identify
          improvements, such as refining responsive layouts to ensure a consistent experience across devices.
          <br />
          <br />
          My experience includes technologies such as&nbsp;
          <span>
            <strong>WordPress</strong>,&nbsp;
          </span>
          <span>
            <strong>HTML</strong>,&nbsp;
          </span>
          <span>
            <strong>SCSS</strong>,&nbsp;
          </span>
          <span>
            <strong>JavaScript</strong>,&nbsp;
          </span>
          <span>
            <strong>React</strong>,&nbsp;
          </span>
          and&nbsp;
          <span>
            <strong>Vue.js</strong>,&nbsp;
          </span>
          which are demonstrated in the projects below.
        </p>
      </div>
    </section>
  );
};

export default About;
