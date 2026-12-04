"use strict";

import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Modo from "../../assets/img/modo.png";
import MyMedium from "../../assets/img/mymedium.png";
import The10Vinyls from "../../assets/img/the-10-vinyls.png";
import HelloWorldByeWorld from "../../assets/img/hello-world-bye-world.png";
import WSMIndustries from "../../assets/video/WSM.mp4";
import InternalOrdering from "../../assets/img/internal-ordering-new.png";
import SEKO from "../../assets/img/seko.png";
import DominoJewellery from "../../assets/img/domino-jewellery.png";

gsap.registerPlugin(ScrollTrigger);

const Portfolio = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".portfolio__item").forEach((item) => {
        const thumbnail = item.querySelector(".thumbnail__container");

        gsap.from(thumbnail, {
          scrollTrigger: {
            trigger: thumbnail,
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

  const projectTypes = [
    {
      type: "professional",
      title: `Professional Projects (includes collaborative agency portfolio)`,
      projects: [
        {
          title: "Internal Ordering (design + dev)",
          name: "Internal Ordering",
          techStack: `Figma, Laravel, JavaScript, HTML5, SCSS`,
          link: "/internal-ordering/",
          image: {
            src: InternalOrdering,
            alt: "Internal Ordering thumbnail",
            position: null,
            target: null,
          },
        },
        {
          title: "WSM Industries (collaborative dev)",
          name: "WSM Industries",
          techStack: `WordPress, Tailwind, JavaScript, ScrollMagic`,
          link: "https://wsm-ind.com/",
          video: {
            src: WSMIndustries,
            alt: "WSM Industries thumbnail",
            target: "_blank",
          },
        },
        {
          title: "SEKO (collaborative dev)",
          name: "SEKO",
          techStack: `PHP (Yii2), Tailwind, jQuery, GSAP, ScrollMagic`,
          link: "https://www.seko.com/global/",
          image: {
            src: SEKO,
            alt: "SEKO thumbnail",
            position: "cover top",
            target: "_blank",
          },
        },
        {
          title: "Domino Jewellery (collaborative dev)",
          name: "Domino Jewellery",
          techStack: `PHP (Yii2), Tailwind, jQuery`,
          link: "https://www.dominojewellery.com/en/",
          image: {
            src: DominoJewellery,
            alt: "Domino Jewellery thumbnail",
            position: "cover top",
            target: "_blank",
          },
        },
      ],
    },
    {
      type: "personal",
      title: "Personal Mini Projects",
      projects: [
        {
          title: "Modo - Landing Page (dev)",
          name: "Modo - Landing Page",
          techStack: `WordPress, PHP, HTML5, SCSS, JavaScript`,
          link: "https://ac9a2890.modo-3xr.pages.dev",
          image: {
            src: Modo,
            alt: "Modo thumbnail",
            position: null,
            target: "_blank",
          },
        },
        {
          title: "myMedium (design + dev)",
          name: "myMedium",
          techStack: `React, Tailwind, jQuery, REST API, Node.js`,
          link: "https://meganklusey.github.io/mymedium/",
          image: {
            src: MyMedium,
            alt: "My Medium thumbnail",
            position: null,
            target: "_blank",
          },
        },
        {
          title: "The 10 Vinyls (design + dev)",
          name: "The 10 Vinyls",
          techStack: `Vue.js, SCSS, TypeScript`,
          link: "https://meganklusey.github.io/the-10-vinyls/",
          image: {
            src: The10Vinyls,
            alt: "The 10 Vinyls thumbnail",
            position: null,
            target: "_blank",
          },
        },
        {
          title: "Hello World / Bye World (design + dev)",
          name: "Hello World / Bye World",
          techStack: "GSAP, SVG, SCSS, JavaScript",
          link: "https://codepen.io/Megan-K/pen/vEBBKxg/",
          image: {
            src: HelloWorldByeWorld,
            alt: "Hello World / Bye World thumbnail",
            position: "cover",
            target: "_blank",
          },
        },
      ],
    },
  ];

  return (
    <section className="portfolio__container" id="portfolio" ref={containerRef}>
      <div className="portfolio__categories">
        {projectTypes.map((projectType, index) => (
          <div key={index} className="portfolio__category">
            {projectType.title && <h3 data-aos="zoom-in">{projectType.title}</h3>}
            <div className="thumbnails__container">
              {projectType.projects?.map((project, index) => (
                <div key={index} className="portfolio__item">
                  <div className="thumbnail__container">
                    {project.image && <img src={project.image.src} className={`thumbnail ${project.image.position || ""}`} alt={project.image.alt} />}
                    {project.video && (
                      <video className="portfolio__video" autoPlay playsInline loop muted>
                        <source src={project.video.src} type="video/mp4"></source>
                      </video>
                    )}
                  </div>
                  <div className="portfolio__info">
                    <div className="project__text">
                      <h4 className="project__name">{project.name}</h4>
                      <p>
                        <span className="list-title">Tech Stack:</span>
                        &nbsp;
                        <span className="list">{project.techStack}</span>
                      </p>
                    </div>
                    {project.name === "Internal Ordering" ? (
                      <Link to="/internal-ordering/" className="view-project">
                        <p>View project</p>
                        <div className="chevron-forward">
                          <ion-icon name="chevron-forward-outline"></ion-icon>
                        </div>
                      </Link>
                    ) : (
                      <a href={project.link} className="view-project" target={project.image?.target || project.video?.target} rel="noreferrer">
                        <p>View project</p>
                        <div className="chevron-forward">
                          <ion-icon name="chevron-forward-outline"></ion-icon>
                        </div>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
