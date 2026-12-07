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
          video: {
            src: SEKO,
            alt: "SEKO thumbnail",
            target: "_blank",
          },
        },
        {
          title: "Domino Jewellery (collaborative dev)",
          name: "Domino Jewellery",
          techStack: `PHP (Yii2), Tailwind, jQuery`,
          link: "https://www.dominojewellery.com/en/",
          video: {
            src: DominoJewellery,
            alt: "Domino Jewellery thumbnail",
            target: "_blank",
          },
        },
        {
          title: "TSL",
          name: "TSL",
          techStack: `WordPress`,
          link: "https://tslprojects.com/",
          video: {
            src: TSL,
            alt: "TSL thumbnail",
            target: null,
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
          techStack: `WordPress, PHP, HTML5, SCSS, JavaScript, GSAP, ScrollMagic`,
          link: "https://ac9a2890.modo-3xr.pages.dev",
          video: {
            src: Modo,
            alt: "Modo thumbnail",
            target: "_blank",
          },
        },
        {
          title: "myMedium (design + dev)",
          name: "myMedium",
          techStack: `React, Tailwind, jQuery, REST API, Node.js`,
          link: "https://meganklusey.github.io/mymedium/",
          video: {
            src: MyMedium,
            alt: "My Medium thumbnail",
            target: "_blank",
          },
        },
        {
          title: "The 10 Vinyls (design + dev)",
          name: "The 10 Vinyls",
          techStack: `Vue.js, SCSS, TypeScript`,
          link: "https://meganklusey.github.io/the-10-vinyls/",
          video: {
            src: The10Vinyls,
            alt: "The 10 Vinyls thumbnail",
            target: "_blank",
          },
        },
        {
          title: "Hello World / Bye World (design + dev)",
          name: "Hello World / Bye World",
          techStack: "GSAP, SVG, SCSS, JavaScript",
          link: "https://codepen.io/Megan-K/pen/vEBBKxg/",
          video: {
            src: HelloWorld,
            alt: "Hello World / Bye World thumbnail",
            target: "_blank",
          },
        },
      ],
    },
  ];

  return (
    <section className="portfolio portfolio__container" id="portfolio" ref={containerRef}>
      <div className="portfolio__categories">
        {projectTypes.map((projectType, index) => (
          <div key={index} className="portfolio__category">
            {projectType.title && (
              <h3 className="category__title" data-aos="zoom-in">
                {projectType.title}
              </h3>
            )}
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
