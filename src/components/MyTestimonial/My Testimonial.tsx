import React from "react";
import Image from "next/image";
import { FaQuoteLeft } from "react-icons/fa";

import type { Testimonial } from "@/Types/MyTestimonial.types";

const testimonials: Testimonial[] = [
  {
    name: "Evren Shah",
    role: "Designer",
    img: "/Frame 18.svg",
    text: "I recently had to jump on 10+ different calls across eight different countries to find the right owner.",
    active: false,
  },
  {
    name: "Flora Sheen",
    role: "Designer",
    img: "/Frame 18 (1).svg",
    text: "I recently had to jump on 10+ different calls across eight different countries to find the right owner.",
    active: true,
  },
  {
    name: "Evren Shah",
    role: "Designer",
    img: "/Frame 18.svg",
    text: "I recently had to jump on 10+ different calls across eight different countries to find the right owner.",
    active: false,
  },
];

const MyTestimonial: React.FC = () => {
  return (
    <section
      id="testimonial"
      dir="ltr"
      className="w-full bg-white px-5 py-16 text-center sm:px-8 lg:px-12 xl:px-24"
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-12 text-3xl font-bold text-black sm:mb-16 sm:text-4xl lg:text-5xl">
          My Testimonial
        </h2>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 md:gap-5 lg:gap-8">
          {testimonials.map((item, index) => (
            <article
              key={`${item.name}-${index}`}
              className={`flex min-w-0 flex-col items-center rounded-2xl p-6 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8 ${
                item.active
                  ? "bg-black text-white md:scale-105"
                  : "border border-gray-100 bg-white text-gray-800"
              }`}
            >
              <FaQuoteLeft
                className={`mb-5 text-3xl ${
                  item.active ? "text-gray-400" : "text-gray-300"
                }`}
                aria-hidden="true"
              />

              <Image
                src={item.img}
                alt={`${item.name} profile`}
                width={64}
                height={64}
                className={`mb-5 h-16 w-16${
                  item.active
                    ? "border-2 border-gray-600"
                    : "border-2 border-gray-200"
                }`}
              />

              <p className="mb-6 text-sm leading-7 sm:text-base">{item.text}</p>

              <div
                className={`mb-3 w-10 border-t-2 ${
                  item.active ? "border-gray-400" : "border-gray-300"
                }`}
              />

              <h3 className="text-base font-semibold">{item.name}</h3>

              <span
                className={`mt-1 text-sm ${
                  item.active ? "text-gray-400" : "text-gray-500"
                }`}
              >
                {item.role}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MyTestimonial;
