"use strict";

import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Modo from "../../assets/video/modo.mp4";
import MyMedium from "../../assets/video/mymedium.mp4";
import The10Vinyls from "../../assets/video/the-10-vinyls.mp4";
import HelloWorld from "../../assets/video/hello-world.mp4";
import WSMIndustries from "../../assets/video/WSM.mp4";
import TSL from "../../assets/video/TSL.mp4";
import SEKO from "../../assets/video/SEKO.mp4";
import DominoJewellery from "../../assets/video/domino-jewellery.mp4";

gsap.registerPlugin(ScrollTrigger);

const Portfolio = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".project").forEach((item) => {
        const video = item.querySelector(".video__container");

        gsap.from(video, {
          scrollTrigger: {
            trigger: video,
            start: "top 85%",
          },
          y: 50,
          autoAlpha: 0,
          duration: 0.8,
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const projects = [
    {
      name: "Modo Museum",
      techStack: `WordPress, PHP, HTML5, SCSS, JavaScript, GSAP, ScrollMagic`,
      link: "https://ac9a2890.modo-3xr.pages.dev",
      video: {
        src: Modo,
      },
      list: [
        "Personal project.",
        "Developed the landing page from scratch, using an existing design as a reference for the layout and animations.",
        "Implemented a range of animations and interactive effects using a combination of GSAP and CSS animations.",
        "Built four different carousel types using vanilla JavaScript, without relying on carousel libraries.",
        "Developed responsive layouts and refined carousel functionality to ensure consistent behaviour across devices and browsers.",
      ],
    },
    {
      name: "WSM Industries",
      techStack: `WordPress, PHP, Tailwind CSS, JavaScript`,
      link: "https://wsm-ind.com/",
      video: {
        src: WSMIndustries,
      },
      list: [
        "Commercial collaborative agency work.",
        "Worked on a full website rebuild to support the company's transition from regional to global brand positioning.",
        "Developed custom post types to organise and manage website content.",
        "Created reusable, customisable Gutenberg blocks to give the client greater control over page content.",
      ],
    },
    {
      name: "SEKO",
      techStack: `PHP (Yii2), Tailwind CSS, jQuery, GSAP, ScrollMagic`,
      link: "https://www.seko.com/global/",
      video: {
        src: SEKO,
      },
      list: [
        "Commercial collaborative agency work.",
        "Contributed to rebuilding a key revenue-driving contact form, implementing validation and error handling, and manually testing user journeys and edge cases.",
        "Added animations to bring the website to life, including an animated world map and image gallery transitions.",
        "Developed reusable UI components shared across multiple regional websites, maintaining consistency and avoiding duplicated code.",
      ],
    },
    {
      name: "Domino Jewellery",
      techStack: `PHP (Yii2), Tailwind, jQuery, Vue.js`,
      link: "https://www.dominojewellery.com/en/",
      video: {
        src: DominoJewellery,
      },
      list: [
        "Commercial collaborative agency work.",
        "Contributed to the website redevelopment, helping bring the client's vision for an elegant, modern jewellery brand to life online.",
        "Worked on the front-end development, testing and back-end integration of a Vue.js product-filtering widget.",
      ],
      notes: [
        "This project showcases the version I worked on, before the website was redesigned with updated branding and changes to some components.",
      ],
    },
    {
      name: "TSL",
      techStack: `WordPress, PHP, ACF, SCSS, jQuery`,
      link: "https://tslprojects.com/",
      video: {
        src: TSL,
      },
      list: [
        "Commercial collaborative agency work.",
        "Worked on an experimental homepage featuring scroll-led video, animated backgrounds and parallax scrolling to create a more immersive visual experience.",
        "Created custom post types and ACF fields to give the client flexibility in managing website content.",
      ],
      notes: [
        "This project showcases the version I worked on. The site has since undergone a redesign.",
      ],
    },
    {
      name: "myMedium",
      techStack: `React, Tailwind, jQuery, REST API, Node.js`,
      link: "https://meganklusey.github.io/mymedium/",
      video: {
        src: MyMedium,
      },
      list: [
        "Personal project.",
        "Integrated the Guardian API to fetch and display the latest news articles, handling edge cases when processing API data.",
        "Used React state and localStorage to implement article favouriting and author following, preserving user activity.",
        "Added small UX details, including a typing animation, animated button interaction and a time-based greeting, alongside responsive layouts for desktop, tablet and mobile.",
      ],
    },
    {
      name: "The 10 Vinyls",
      techStack: `Vue.js, SCSS, TypeScript`,
      link: "https://meganklusey.github.io/the-10-vinyls/",
      video: {
        src: The10Vinyls,
      },
      list: [
        "Personal project.",
        "Built a basic storefront inspired by Apple's Top 100 Albums, featuring a selection of ten vinyl records.",
        "Implemented album quantity controls using state management, handling edge cases when switching between manual input and increment/decrement buttons, with a maximum quantity of 100 per item.",
        "Added interactive hover effects, including album-specific background colours, tilting album covers and sliding vinyl animations.",
      ],
    },
    {
      name: "Hello World / Bye World",
      techStack: "GSAP, SVG, SCSS, JavaScript",
      link: "https://codepen.io/Megan-K/pen/vEBBKxg/",
      video: {
        src: HelloWorld,
      },
      list: [
        "Personal project.",
        "Explored GSAP timelines and CSS animations to bring SVG elements to life.",
        "Created a scroll-triggered day-to-night sequence, animating the sun and moon along SVG motion paths as the sky transitions from blue to purple.",
        "Coordinated the appearance and flickering of stars, moon animations and text transitions, creating a cohesive visual experience.",
      ],
    },
  ];

  return (
    <section
      className="portfolio portfolio__container"
      id="portfolio"
      ref={containerRef}
    >
      <div className="portfolio__items">
        {projects.map((project, index) => (
          <div key={index} className="project">
            <div className="video__container">
              {project.video && (
                <video
                  className="portfolio__video"
                  autoPlay
                  playsInline
                  loop
                  muted
                >
                  <source src={project.video.src} type="video/mp4"></source>
                </video>
              )}
            </div>
            <div className="project__info">
              <div className="project__text">
                <h4 className="project__name">{project.name}</h4>
                <p className="project__tech">
                  <span className="project__tech-list">
                    {project.techStack}
                  </span>
                </p>
                <ul className="project__details">
                  {project.list.map((item, index) => (
                    <li key={index} className="project__detail">
                      {item}
                    </li>
                  ))}
                </ul>
                {project.notes?.length && (
                  <ul className="project__notes">
                    <br />
                    {project.notes?.map((item, index) => (
                      <li key={index} className="project__note">
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <a
                href={project.link}
                className="view-project"
                target="_blank"
                rel="noreferrer"
              >
                <p>View project</p>
                <div className="chevron-forward">
                  <ion-icon name="chevron-forward-outline"></ion-icon>
                </div>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
