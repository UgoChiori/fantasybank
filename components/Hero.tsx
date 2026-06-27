import React from "react";
import Link from "next/link";
import Image from "next/image";

const Hero: React.FC = () => {
  return (
    <section className="bg-gray-200 px-6 py-20 md:py-28">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE - TEXT */}
        <div className="text-center md:text-left">

          {/* HEADLINE */}
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
            Banking across Africa.{" "}
            <span className="text-green-800">One unified network.</span>
          </h1>

          {/* SUBTEXT */}
          <p className="mt-6 text-gray-600 text-base md:text-lg max-w-xl">
            Send, receive, and withdraw money seamlessly across countries and cities.
            Built to make African banking feel borderless.
          </p>

          {/* CTA */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 md:justify-start justify-center">
            <Link
              href="/signup"
              className="bg-green-900 text-white px-6 py-3 rounded-md font-medium hover:bg-green-800 transition"
            >
              Open Account
            </Link>

            <Link
              href="/how-it-works"
              className="border border-gray-300 px-6 py-3 rounded-md font-medium hover:border-gray-500 transition"
            >
              Learn How It Works
            </Link>
          </div>

          {/* TRUST LINE */}
          <div className="mt-10 text-sm text-gray-500">
            Secure • Fast • Multi-country banking infrastructure
          </div>

        </div>
{/* RIGHT SIDE - IMAGE */}
<div className="flex justify-center md:justify-end">
  <div className="relative w-full max-w-md md:max-w-lg overflow-hidden rounded-xl">

    {/* optional soft background glow */}
    <div className="absolute inset-0 bg-green-100 blur-3xl opacity-30" />

    <Image
      src="/images/hero.png"
      alt="Fantasy Bank Preview"
      width={700}
      height={700}
      className="relative z-10 object-cover opacity-60 md:opacity-70 scale-110 md:scale-125"
      priority
    />

  </div>
</div>
        {/* <div className="flex justify-center md:justify-end">
          <div className="relative w-full max-w-sm">
            <Image
              src="/images/hero.png"
              alt="Fantasy Bank Preview"
              width={500}
              height={500}
              className="rounded-xl shadow-lg object-cover"
              priority
            />
          </div>
        </div> */}

      </div>
    </section>
  );
};

export default Hero;