import React from "react";
import Image from "next/image";
import { FaFacebook, FaReddit, FaTwitter, FaDiscord } from "react-icons/fa";

const HeroBanner = () => {
  return (
    <section className="w-full bg-white px-6 md:px-20 py-10 md:py-12">
      <div
        dir="ltr"
        className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_1.2fr] items-center gap-8 md:gap-10"
      >
        {/* IMAGE - First on Mobile, Right on Desktop */}
        <div className="w-full flex items-center justify-center order-1 md:order-2">
          <Image
            src="/Frame 20.svg"
            alt="Frontend Developer Illustration"
            width={650}
            height={550}
            priority
            className="w-full max-w-150 h-auto object-contain"
          />
        </div>

        {/* TEXT - Second on Mobile, Left on Desktop */}
        <div className="flex flex-col items-start text-black order-2 md:order-1">
          <h1 className="text-[30px] md:text-[36px] leading-[1.4] font-normal">
            Hello I’am <span className="font-extrabold">Amier Reza.</span>
          </h1>

          <h2 className="text-[30px] md:text-[36px] leading-[1.4] font-extrabold">
            Frontend{" "}
            <span className="text-white [text-shadow:-1px_-1px_0_#000,1px_-1px_0_#000,-1px_1px_0_#000,1px_1px_0_#000]">
              Developer
            </span>
          </h2>

          <h2 className="text-[30px] md:text-[36px] leading-[1.4] font-normal">
            Based In <span className="font-extrabold">Iran.</span>
          </h2>

          {/* Description */}
          <p className="text-[13px] text-gray-500 leading-normal max-w-110 mt-5">
            I’m Amier Reza Lorem Ipsum is simply dummy text of the printing and
            typesetting industry. Lorem Ipsum has been the industry's standard
            dummy text ever since the 1500s, when an unknown printer took a
            galley of type and scrambled it to specimen book.
          </p>

          {/* Social Media */}
          <div className="flex items-center gap-5 mt-16">
            <a
              href="#"
              aria-label="Facebook"
              className="w-10 h-10 flex items-center justify-center bg-black text-white border-2 border-black rounded-sm"
            >
              <FaFacebook size={18} />
            </a>

            <a
              href="#"
              aria-label="Reddit"
              className="w-10 h-10 flex items-center justify-center border-2 border-black text-black rounded-sm"
            >
              <FaReddit size={18} />
            </a>

            <a
              href="#"
              aria-label="Twitter"
              className="w-10 h-10 flex items-center justify-center border-2 border-black text-black rounded-sm"
            >
              <FaTwitter size={18} />
            </a>

            <a
              href="#"
              aria-label="Discord"
              className="w-10 h-10 flex items-center justify-center border-2 border-black text-black rounded-sm"
            >
              <FaDiscord size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
