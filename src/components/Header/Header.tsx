"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "About Me", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Project", href: "#projects" },
    { label: "Contact me", href: "#contact" },
  ];

  return (
    <header className="w-full bg-white px-6 md:px-8 py-4">
      <div className="max-w-7xl mx-auto">
        {/* Desktop Header */}
        <div className="hidden md:grid grid-cols-3 items-center">
          {/* Left: Resume */}
          <div className="flex justify-start">
            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 px-4 py-3 rounded-lg bg-black text-white hover:bg-gray-800 transition"
            >
              <FiDownload size={18} />
              Resume
            </a>
          </div>

          {/* Center: Navigation */}
          <nav className="flex justify-center">
            <ul
              dir="ltr"
              className="flex flex-row flex-nowrap items-center gap-8 font-semibold text-black"
            >
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-gray-500 transition"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: Logo */}
          <div className="flex justify-end items-center gap-3">
            <p className="font-bold text-lg text-black">Personal</p>
            <Image
              src="/logo 1.svg"
              alt="Personal Logo"
              width={40}
              height={40}
              className="w-10 h-10"
            />
          </div>
        </div>

        {/* Mobile Header */}
        <div className="flex md:hidden items-center justify-between">
          {/* Logo: Left */}

          {/* Hamburger: Right */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="text-black text-3xl"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>

          <div className="flex items-center gap-3">
            <Image
              src="/logo 1.svg"
              alt="Personal Logo"
              width={40}
              height={40}
              className="w-10 h-10"
            />
            <p className="font-bold text-lg text-black">Personal</p>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-5 border-t border-gray-200 pt-5">
          <nav>
            <ul className="flex flex-col gap-5 font-semibold text-black text-center">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block hover:text-gray-500 transition"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="/resume.pdf"
            download
            className="mt-6 flex w-fit items-center gap-2 px-4 py-3 rounded-lg bg-black text-white m-auto"
          >
            <FiDownload size={18} />
            Resume
          </a>

          <div className="border-b mt-2 border-gray-200"></div>
        </div>
      )}
    </header>
  );
};

export default Header;
