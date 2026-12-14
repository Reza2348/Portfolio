"use client";

import React from "react";
import Image from "next/image";

import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

interface Project {
  id: string;
  title: string;
  img: string;
  alt: string;
  desc: string;
  reverse: boolean;
}

const projects: Project[] = [
  {
    id: "01",
    title: "Crypto Screener Application",
    img: "/image 771.svg",
    alt: "Crypto Screener App Preview",
    desc: "A React-based crypto screener that uses live CoinGecko API data to filter and analyze cryptocurrencies by market cap, volume, and price trends.",
    reverse: false,
  },
  {
    id: "02",
    title: "Euphoria - Ecommerce Website Template",
    img: "/image 770.svg",
    alt: "Ecommerce Template Preview",
    desc: "A modern and stylish eCommerce apparel template built using React and Tailwind CSS, with responsive layouts and smooth UX.",
    reverse: true,
  },
  {
    id: "03",
    title: "Blog Website Template",
    img: "/image 770 (1).svg",
    alt: "Blog Template Preview",
    desc: "A clean, minimal, and fully responsive blog website template ideal for personal or tech blogging with optimized readability.",
    reverse: false,
  },
];

const MyProjects: React.FC = () => {
  return (
    <section
      id="projects"
      dir="ltr"
      className="w-full overflow-hidden bg-black px-5 py-12 text-white sm:px-8 sm:py-16 lg:px-12 xl:px-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Title */}
        <h2 className="mb-12 text-center text-3xl font-bold sm:mb-16 sm:text-4xl lg:text-5xl">
          My Projects
        </h2>

        {/* Projects */}
        <div className="flex flex-col gap-16 sm:gap-20 lg:gap-24">
          {projects.map((project) => (
            <article
              key={project.id}
              className={`flex w-full min-w-0 flex-col items-center gap-8 md:flex-row md:gap-10 lg:gap-16 ${
                project.reverse ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Project Image */}
              <div className="flex w-full justify-center md:w-1/2">
                <div className="w-full max-w-[320px] sm:max-w-md md:max-w-full">
                  <Image
                    src={project.img}
                    alt={project.alt}
                    width={600}
                    height={400}
                    className="h-auto w-full rounded-xl object-contain"
                  />
                </div>
              </div>

              {/* Project Details */}
              <div className="w-full min-w-0 text-center md:w-1/2 md:text-left">
                <span className="mb-3 block text-2xl font-bold text-gray-400 sm:text-3xl md:text-4xl">
                  {project.id}
                </span>

                <h3 className="mb-5 break-words text-xl font-bold leading-snug text-white sm:text-2xl md:text-3xl lg:text-4xl">
                  {project.title}
                </h3>

                <p className="text-sm leading-7 text-gray-300 sm:text-base sm:leading-8 lg:text-lg">
                  {project.desc}
                </p>

                {/* Project Links */}
                <div className="mt-6 flex items-center justify-center gap-5 md:justify-start">
                  <a
                    href="#"
                    aria-label={`GitHub repository for ${project.title}`}
                    className="text-xl text-white transition-colors hover:text-gray-400"
                  >
                    <FaGithub />
                  </a>

                  <a
                    href="#"
                    aria-label={`View ${project.title}`}
                    className="text-lg text-white transition-colors hover:text-gray-400"
                  >
                    <FaExternalLinkAlt />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MyProjects;
