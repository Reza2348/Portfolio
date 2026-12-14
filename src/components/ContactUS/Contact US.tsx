"use client";

import React, { useState } from "react";
import type { FormEvent } from "react";

import {
  FaFacebookF,
  FaRedditAlien,
  FaTwitter,
  FaDiscord,
} from "react-icons/fa";

import type { IconButtonProps, SocialLink } from "@/Types/ContactUS.types";

const IconButton: React.FC<IconButtonProps & { href: string }> = ({
  icon,
  highlight = false,
  label,
  href,
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className={`flex h-10 w-10 items-center justify-center rounded-md border transition duration-300 ${
      highlight
        ? "border-black bg-black text-white"
        : "border-gray-300 text-black hover:border-black hover:bg-black hover:text-white"
    }`}
  >
    {icon}
  </a>
);

const socialLinks: SocialLink[] = [
  {
    name: "Facebook",
    icon: <FaFacebookF />,
    href: "#",
    highlight: true,
  },
  {
    name: "Reddit",
    icon: <FaRedditAlien />,
    href: "#",
  },
  {
    name: "Twitter",
    icon: <FaTwitter />,
    href: "#",
  },
  {
    name: "Discord",
    icon: <FaDiscord />,
    href: "#",
  },
];

type FormStatus = "idle" | "loading" | "success" | "error";

const ContactUS: React.FC = () => {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setStatus("loading");
    setMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    formData.append(
      "access_key",
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "",
    );

    formData.append("subject", "New Contact Message - Portfolio");
    formData.append("from_name", "Portfolio Contact Form");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
        setMessage("Your message has been sent successfully!");

        form.reset();
      } else {
        setStatus("error");
        setMessage(
          result.message ||
            result.body?.message ||
            "Something went wrong. Please try again.",
        );
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please check your internet connection.");
    }
  };

  return (
    <section
      id="contact"
      dir="ltr"
      className="w-full bg-white px-5 py-16 sm:px-8 md:px-12 lg:px-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-2 md:gap-10 lg:gap-16">
        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="w-full space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your name"
            required
            minLength={2}
            className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm text-black outline-none transition focus:border-black focus:ring-2 focus:ring-black"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm text-black outline-none transition focus:border-black focus:ring-2 focus:ring-black"
          />

          <input
            type="url"
            name="website"
            placeholder="Your website (if exists)"
            className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm text-black outline-none transition focus:border-black focus:ring-2 focus:ring-black"
          />

          <textarea
            name="message"
            rows={4}
            placeholder="How can I help?*"
            required
            minLength={10}
            className="w-full resize-none rounded-md border border-gray-300 px-4 py-3 text-sm text-black outline-none transition focus:border-black focus:ring-2 focus:ring-black"
          />

          {/* Spam Protection */}
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          {/* Status Message */}
          {message && (
            <p
              role="status"
              aria-live="polite"
              className={`rounded-md p-3 text-sm ${
                status === "success"
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {message}
            </p>
          )}

          <div className="flex flex-col items-start gap-5 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="submit"
              disabled={status === "loading"}
              className="rounded-md bg-black px-6 py-3 font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === "loading" ? "Sending..." : "Get In Touch"}
            </button>

            <div className="flex flex-wrap gap-2">
              {socialLinks.map((social) => (
                <IconButton
                  key={social.name}
                  icon={social.icon}
                  label={social.name}
                  href={social.href}
                  highlight={social.highlight}
                />
              ))}
            </div>
          </div>
        </form>

        {/* Contact Information */}
        <div className="flex flex-col justify-center">
          <h2 className="mb-3 text-3xl font-semibold text-black sm:text-4xl lg:text-5xl">
            Let’s <span className="font-extrabold underline">talk</span> for
          </h2>

          <h3 className="mb-4 text-3xl font-bold text-black sm:text-4xl lg:text-5xl">
            Something special
          </h3>

          <p className="mb-6 max-w-md text-sm leading-7 text-gray-500 sm:text-base">
            I seek to push the limits of creativity to create high-engaging,
            user-friendly, and memorable interactive experiences.
          </p>

          <a
            href="mailto:amier.reza.n.1382@gmail.com"
            className="mb-3 break-all text-base font-semibold text-black transition hover:text-gray-500 sm:text-lg"
          >
            amier.reza.n.1382@gmail.com
          </a>

          <a
            href="tel:1234567890"
            className="text-base font-semibold text-black transition hover:text-gray-500 sm:text-lg"
          >
            1234567890
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactUS;
