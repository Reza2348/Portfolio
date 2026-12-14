import React from "react";
import {
  FaJs,
  FaGitAlt,
  FaBootstrap,
  FaHtml5,
  FaCss3,
  FaReact,
} from "react-icons/fa";
import { SiSass } from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";
import type { IconType } from "react-icons";
import { SiTypescript } from "react-icons/si";
import { RiNextjsFill } from "react-icons/ri";
import { SiMongodb } from "react-icons/si";
import { RiSupabaseFill } from "react-icons/ri";

interface Skill {
  name: string;
  icon: IconType;
  highlight?: boolean;
}

const skills: Skill[] = [
  { name: "Git/Github", icon: FaGitAlt },
  { name: "Javascript", icon: FaJs, highlight: true },
  { name: "Sass/Scss", icon: SiSass },
  { name: "Bootstrap", icon: FaBootstrap },
  { name: "Tailwind CSS", icon: RiTailwindCssFill },
  { name: "HTML5", icon: FaHtml5 },
  { name: "CSS3", icon: FaCss3 },
  { name: "React", icon: FaReact },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Next js", icon: RiNextjsFill },
  { name: "Mongodb", icon: SiMongodb },
  { name: "supabase", icon: RiSupabaseFill },
];

const MySkills: React.FC = () => {
  return (
    <section
      id="skills"
      className="w-full bg-white px-5 py-16 sm:px-8 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Title */}
        <h2 className="mb-10 text-center text-3xl font-bold text-black sm:text-4xl lg:text-md">
          <span> My </span> Skills
        </h2>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4">
          {skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <div
                key={skill.name}
                className={`group flex min-h-[150px] flex-col items-center justify-center rounded-2xl border p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:min-h-[170px] sm:p-6 ${
                  skill.highlight
                    ? "border-black bg-black text-white"
                    : "border-gray-200 bg-white text-black hover:border-black"
                }`}
              >
                <Icon
                  className="mb-4 text-4xl transition-transform duration-300 group-hover:scale-110 sm:text-5xl"
                  aria-hidden="true"
                />

                <p className="text-center text-sm font-semibold sm:text-base md:text-lg">
                  {skill.name}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MySkills;
