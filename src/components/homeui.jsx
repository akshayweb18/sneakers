import React from "react";
import Image from "next/image";

const Homeui = () => {
  return (
    <div className="relative overflow-hidden">
      <section className="relative min-h-screen overflow-hidden bg-[#1c1c1c] text-white">
        {/* BACKGROUND WAVE */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <svg
            className="absolute bottom-15 sm:bottom-20 md:bottom-10   left-0 w-[200%]" 
            viewBox="0 0 2880 240"
            preserveAspectRatio="none"
          >
            <defs>
              <filter id="neonGlow">
                <feGaussianBlur stdDeviation="6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <g>
              <path
                d="M0 120 
                  C 240 20, 480 220, 720 120
                  C 960 20, 1200 220, 1440 120
                  C 1680 20, 1920 220, 2160 120
                  C 2400 20, 2640 220, 2880 120"
                fill="none"
                stroke="#a3ff12"
                strokeWidth="14"
                strokeLinecap="round"
                filter="url(#neonGlow)"
              />

              <path
                d="M0 95 
                  C 240 -5, 480 195, 720 95
                  C 960 -5, 1200 195, 1440 95
                  C 1680 -5, 1920 195, 2160 95
                  C 2400 -5, 2640 195, 2880 95"
                fill="none"
                stroke="#65ff00"
                strokeWidth="8"
                strokeLinecap="round"
                filter="url(#neonGlow)"
                opacity="0.85"
              />

              <path
                d="M0 145 
                  C 240 45, 480 245, 720 145
                  C 960 45, 1200 245, 1440 145
                  C 1680 45, 1920 245, 2160 145
                  C 2400 45, 2640 245, 2880 145"
                fill="none"
                stroke="#ffffff"
                strokeWidth="6"
                strokeLinecap="round"
                filter="url(#neonGlow)"
                opacity="0.6"
              />
            </g>
          </svg>
        </div>

        {/* CONTENT + SHOE */}
        <div className="relative z-10 mx-auto max-w-7xl min-h-screen px-6 pt-36 md:pt-40 flex flex-col items-center text-center">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-semibold">
            Design & high quality
          </h1>

          <p className="mt-4 max-w-xl text-gray-300 text-sm sm:text-base">
            Sale of high-quality branded sneakers in a wide range with unique designs
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button className="rounded-full bg-lime-400 px-6 py-3 text-black font-medium transition hover:scale-105">
              Open Store
            </button>
            <button className="rounded-full border border-lime-400 px-6 py-3 text-lime-400 transition hover:bg-lime-400 hover:text-black hover:scale-105">
              Explore More
            </button>
          </div>

          {/* 👟 CENTERED SHOE */}
          <div
            className="
              relative mt-0 sm:mt-2 md:mt-35
              md:absolute md:left-1/2 md:top-1/2
              md:-translate-x-1/2 md:-translate-y-1/2
              pointer-events-none
            "
          >
            <Image
              src="/nike.png"
              alt="Nike"
              width={1000}
              height={1000}
              className="rotate-20 w-[240px] sm:w-[320px] md:w-[420px]"
            />
            
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homeui;
