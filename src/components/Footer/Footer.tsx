import React from "react";
import Image from "next/image";

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-gray-700 bg-black py-4 text-white">
      <div className="container mx-auto flex flex-col items-center justify-between px-4 md:flex-row">
        {/* Logo */}
        <div className="space-y-1 text-right text-xs">
          <p>© 2019–2023 Personal</p>
          <p className="opacity-70">Made In Figma</p>
        </div>

        {/* Copyright */}

        <div className="mb-2 flex items-center gap-2 md:mb-0">
          <span className="text-sm font-semibold">Personal</span>
          <Image
            src="/logo 2.svg"
            alt="Logo"
            width={20}
            height={20}
            className="h-5 w-5 object-contain"
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
