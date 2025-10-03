"use client";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      className="relative bg-cover bg-center py-16 px-6"
      style={{
        backgroundImage: "url(/assets/img/home-1/hero/Hero_bg2.jpg)",
      }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-8">
        {/* Left Image */}
        <div className="flex justify-center md:justify-start">
          <Image
            src="/assets/img/home-1/hero/CharHacker.png"
            alt="Hero Character"
            width={400}
            height={400}
            className="rounded-lg shadow-lg"
            priority
          />
        </div>

        {/* Right Content */}
        <div className="text-center md:text-left space-y-6">
          <h6 className="text-lg font-medium text-gray-200">
            Your Gateway to the Ultimate Cyber Arena . . .
          </h6>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Level Up Your Hacking Skills
          </h1>
          <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start">
            <a
              href="/game-details"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Start Playing
            </a>
            {/* 
            <a
              href="/game"
              className="px-6 py-3 border border-white text-white rounded-lg hover:bg-white hover:text-black transition"
            >
              Explore Challenges
            </a> 
            */}
          </div>
        </div>
      </div>
    </section>
  );
}



