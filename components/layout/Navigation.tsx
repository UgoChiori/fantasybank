"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bars3BottomRightIcon, XMarkIcon } from "@heroicons/react/24/solid";

interface NavLink {
  name: string;
  link: string;
}

const Navigation: React.FC = () => {
  const navLinks: NavLink[] = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about" },
    { name: "Contact", link: "/support" },
    { name: "Dashboard", link: "/ddashboard" },
  ];

  const authLinks: NavLink[] = [
    { name: "Login", link: "/login" },
    { name: "Register", link: "/register" },
  ];

  const [isOpen, setIsOpen] = useState(false);

  return (
      <header className="w-full bg-gray-200 border-b border-gray-100 shadow-md sticky top-0 z-50">
      <div className="h-20 flex items-center justify-between px-6 md:px-10 max-w-7xl mx-auto relative">
        {/* Logo */}
        <Link href="/" className="flex items-center flex-shrink-0">
          <Image
            src="/images/fbalogo.png"
            width={150}
            height={150}
            alt="Fantasy Bank of Africa Logo"
          />
        </Link>


        <ul className="hidden md:flex items-center gap-8 font-Montserrat text-green-900 font-medium">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.link}
                className="relative group hover:text-green-900 transition py-2 "
              >
                {link.name}
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-green-900 group-hover:w-full transition-all duration-300" />
              </Link>
            </li>
          ))}
        </ul>

        {/* RIGHT AUTH LINKS */}
        <ul className="hidden md:flex items-center gap-2 font-Montserrat text-green-900 font-medium">
          {authLinks.map((link) => (
            <li key={link.name}>
              <Link
                href={link.link}
                className={`px-4 py-2 rounded-md transition ${
                  link.name === "Register"
                    ? "bg-green-900 text-white hover:bg-green-700"
                    : "hover:bg-green-100"
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* MOBILE TOGGLE BUTTON */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-md transition z-50 cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-900"
        >
          {isOpen ? (
            <XMarkIcon className="h-6 w-6 text-green-900" />
          ) : (
            <Bars3BottomRightIcon className="h-6 w-6 text-green-900" />
          )}
        </button>

        {/* MOBILE DROPDOWN MENU */}
        <div
          className={`absolute left-0 right-0 top-20 w-full bg-gray-200 shadow-lg md:hidden border-t border-gray-100 transition-all duration-300 ease-in-out z-40 overflow-hidden ${
            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="flex flex-col py-4 font-Montserrat text-green-900">
            {[...navLinks, ...authLinks].map((link) => (
              <li key={link.name} className="w-full">
                <Link
                  href={link.link}
                  onClick={() => setIsOpen(false)}
                  className="block w-full py-3 px-8 hover:bg-gray-100 transition"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
