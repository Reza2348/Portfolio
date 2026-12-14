import React from "react";
import { FaYoutube, FaApple } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import type { IconType } from "react-icons";

interface Experience {
  company: string;
  role: string;
  icon: IconType;
  iconClass: string;
  period: string;
  bgColor?: string;
  description: string;
}

const experiences: Experience[] = [
  {
    company: "Google",
    role: "Lead Software Engineer",
    icon: FcGoogle,
    iconClass: "text-2xl",
    period: "Nov 2019 – Present",
    description:
      "As a Senior Software Engineer at Google, I played a pivotal role in developing innovative solutions for Google's core search algorithms. Collaborating with a dynamic team of engineers, I contributed to the enhancement of search accuracy and efficiency, optimizing user experiences for millions of users worldwide.",
  },
  {
    company: "Youtube",
    role: "Software Engineer",
    icon: FaYoutube,
    iconClass: "text-2xl text-[#FF0000]",
    period: "Jan 2017 – Oct 2019",
    bgColor: "#404040",
    description:
      "At Youtube, I served as a Software Engineer, focusing on the design and implementation of backend systems for the social media giant's dynamic platform. Working on projects that involved large-scale data processing and user engagement features, I leveraged my expertise to ensure seamless functionality and scalability.",
  },
  {
    company: "Apple",
    role: "Junior Software Engineer",
    icon: FaApple,
    iconClass: "text-2xl text-white",
    period: "Jan 2016 – Dec 2017",
    description:
      "During my tenure at Apple, I held the role of Software Architect, where I played a key role in shaping the architecture of mission-critical software projects. Responsible for designing scalable and efficient systems, I provided technical leadership to a cross-functional team.",
  },
];

const MyExperience: React.FC = () => {
  return (
    <section
      id="experience"
      dir="ltr"
      className="w-full overflow-hidden bg-black px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto w-full max-w-5xl">
        <h2 className="mb-8 text-center text-2xl font-bold sm:mb-12 sm:text-3xl md:text-4xl">
          My <span className="font-extrabold">Experience</span>
        </h2>

        <div className="flex flex-col gap-4 sm:gap-6">
          {experiences.map((exp) => {
            const Icon = exp.icon;

            return (
              <article
                key={exp.company}
                style={{
                  backgroundColor: exp.bgColor ?? "#111111",
                }}
                className="w-full min-w-0 rounded-xl border border-gray-700 p-4 transition-all duration-300 hover:border-gray-500 sm:p-5 md:p-6"
              >
                {/* Header */}
                <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  {/* Icon and Role */}
                  <div className="flex min-w-0 items-center gap-3">
                    <Icon
                      className={`shrink-0 ${exp.iconClass}`}
                      aria-hidden="true"
                    />

                    <h3 className="min-w-0 wrap-break-word text-left text-base font-semibold leading-snug sm:text-lg md:text-xl">
                      {exp.role} at {exp.company}
                    </h3>
                  </div>

                  {/* Period */}
                  <span className="shrink-0 text-left text-xs text-gray-400 sm:text-right sm:text-sm">
                    {exp.period}
                  </span>
                </div>

                {/* Description */}
                <p className="mt-4 wrap-break-word text-left text-sm leading-7 text-gray-300 sm:text-base">
                  {exp.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MyExperience;
