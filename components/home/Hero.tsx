import React from "react";
// import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

const Hero: React.FC = () => {
  return (
    <section className="bg-gray-200 px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-2">
        
        {/* LEFT SIDE - CONTENT */}
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-bold leading-tight text-gray-900 md:text-5xl">
            Banking across Africa.{" "}
            <span className="text-green-800">
              One unified network.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base text-gray-600 md:text-lg">
            Send, receive, and withdraw money seamlessly across countries and
            cities. Built to make African banking feel borderless.
          </p>

          {/* CALL TO ACTIONS - Using a group role instead of <nav> */}
          <div 
            role="group" 
            aria-label="Hero actions" 
            className="mt-8 flex flex-col justify-center gap-4 sm:flex-row md:justify-start"
          >
            <Button
              href="/signup"
              className="rounded-md bg-green-900 px-6 py-3 font-medium text-white transition hover:bg-green-800"
            >
              Open Account
            </Button>

            <Button
              href="/how-it-works"
              className="rounded-md border border-gray-300 px-6 py-3 font-medium transition hover:border-gray-500"
            >
              Learn How It Works
            </Button>
          </div>

          {/* KEY BENEFITS - Using clean list item styling to avoid screen-reader chatter */}
          <div className="mt-10 text-sm text-gray-500">
            <ul className="flex flex-wrap justify-center gap-x-3 md:justify-start" aria-label="Key features">
              <li>Secure</li>
              <li className="before:content-['•'] before:mr-3 text-gray-500">Fast</li>
              <li className="before:content-['•'] before:mr-3 text-gray-500">Multi-country banking infrastructure</li>
            </ul>
          </div>
        </div>

        {/* RIGHT SIDE - HERO IMAGE */}
        <figure className="flex justify-center md:justify-end">
          <div className="relative w-full max-w-md overflow-hidden rounded-xl md:max-w-lg">
            
            {/* Decorative glow */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-green-100 opacity-30 blur-3xl"
            />

            <Image
              src="/images/hero.png"
              alt="Digital banking platform connecting people across Africa."
              width={700}
              height={700}
              priority
              className="relative z-10 scale-110 object-cover opacity-60 md:scale-125 md:opacity-70"
            />
          </div>
        </figure>

      </div>
    </section>
  );
};

export default Hero;