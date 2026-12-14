"use client";

import React from "react";
import Image from "next/image";
import { FaGithub, FaTwitter } from "react-icons/fa";

const Aboutme: React.FC = () => {
  return (
    <section
      id="about"
      dir="ltr"
      className="w-full bg-white px-5 py-12 text-white sm:px-8 sm:py-16 lg:px-12 xl:px-24"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 md:flex-row md:gap-12 lg:gap-16">
        {/* Image */}
        <div className="flex w-full justify-center md:w-1/2">
          <div className="relative aspect-square w-full max-w-70 sm:max-w-sm md:max-w-md">
            <Image
              src="/Group 1000015845.svg"
              alt="About me illustration"
              fill
              priority
              sizes="(max-width: 640px) 280px, (max-width: 1024px) 384px, 448px"
              className="object-contain"
            />
          </div>
        </div>

        {/* Content */}
        <div className="w-full min-w-0 text-center md:w-1/2 md:text-left">
          <h2 className="mb-6 text-center text-3xl font-bold text-black sm:text-4xl md:text-left">
            About Me
          </h2>

          <div className="space-y-4 text-center text-sm leading-7 text-gray-700 sm:text-base sm:leading-8 lg:text-lg md:text-left">
            <p>
              I'm a passionate, self-proclaimed designer who specializes in full
              stack development (React.js & Node.js). I am very enthusiastic
              about bringing the technical and visual aspects of digital
              products to life. User experience, pixel perfect design, and
              writing clear, readable, highly performant code matters to me.
            </p>

            <p>
              I began my journey as a web developer in 2015, and since then,
              I've continued to grow and evolve as a developer, taking on new
              challenges and learning the latest technologies along the way.
              Now, in my early thirties, 7 years after starting my web
              development journey, I'm building cutting-edge web applications
              using modern technologies such as Next.js, TypeScript, NestJS,
              TailwindCSS, Supabase and much more.
            </p>

            <p>
              When I'm not in full-on developer mode, you can find me hovering
              around on Twitter or on Indie Hacker, witnessing the journey of
              early startups or enjoying some free time. You can follow me on
              Twitter where I share tech-related bites and build in public, or
              you can follow me on GitHub.
            </p>
          </div>

          {/* Social Links */}
          <div className="mt-6 flex items-center justify-center gap-5 md:justify-start">
            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="text-2xl text-gray-700 transition-colors hover:text-blue-500"
            >
              <FaTwitter />
            </a>

            <a
              href="https://github.com/Reza2348"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-2xl text-gray-700 transition-colors hover:text-black"
            >
              <FaGithub />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Aboutme;
