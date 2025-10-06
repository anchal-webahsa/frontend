"use client";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-black overflow-hidden">
      {/* Circuit Board Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-full">
          <svg className="w-full h-full" viewBox="0 0 1000 1000" fill="none">
            <defs>
              <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <path d="M0 50h20M80 50h20M50 0v20M50 80v20M20 20l10 10M70 70l10 10M20 80l10-10M70 20l10-10" 
                      stroke="#00ff41" strokeWidth="1" opacity="0.3"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#circuit)"/>
          </svg>
        </div>
      </div>

      {/* Holographic Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Floating UI Elements - Hidden on mobile, visible on larger screens */}
        <div className="hidden md:block absolute top-20 left-10 w-16 h-16 border-2 border-green-400 rounded-full animate-pulse opacity-60">
          <div className="w-full h-full rounded-full bg-green-400 opacity-20 animate-ping"></div>
        </div>
        
        <div className="hidden lg:block absolute top-40 right-20 w-20 h-12 border border-green-400 bg-black bg-opacity-50 backdrop-blur-sm">
          <div className="text-green-400 text-xs p-2 font-mono">DEOO!</div>
        </div>
        
        <div className="hidden md:block absolute bottom-40 left-20 w-24 h-16 border border-green-400 bg-black bg-opacity-50 backdrop-blur-sm">
          <div className="text-green-400 text-xs p-2 font-mono">
            <div>STATUS: ONLINE</div>
            <div>LEVEL: 99</div>
          </div>
        </div>

        {/* Mobile-friendly floating elements */}
        <div className="md:hidden absolute top-32 right-4 w-12 h-8 border border-green-400 bg-black bg-opacity-50 backdrop-blur-sm">
          <div className="text-green-400 text-xs p-1 font-mono">ONLINE</div>
        </div>
        
        <div className="md:hidden absolute bottom-32 left-4 w-16 h-10 border border-green-400 bg-black bg-opacity-50 backdrop-blur-sm">
          <div className="text-green-400 text-xs p-1 font-mono">
            <div>LEVEL: 99</div>
          </div>
        </div>

        {/* Circuit Lines - Responsive */}
        <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 1000 1000">
          <path d="M100 200 L300 200 L300 400 L500 400" stroke="#00ff41" strokeWidth="1" opacity="0.3" fill="none" className="hidden md:block"/>
          <path d="M700 100 L800 100 L800 300 L900 300" stroke="#00ff41" strokeWidth="1" opacity="0.3" fill="none" className="hidden lg:block"/>
          <path d="M200 600 L400 600 L400 800 L600 800" stroke="#00ff41" strokeWidth="1" opacity="0.3" fill="none" className="hidden md:block"/>
          {/* Mobile circuit lines */}
          <path d="M50 150 L200 150 L200 300 L350 300" stroke="#00ff41" strokeWidth="1" opacity="0.2" fill="none" className="md:hidden"/>
          <path d="M650 100 L800 100 L800 250 L950 250" stroke="#00ff41" strokeWidth="1" opacity="0.2" fill="none" className="md:hidden"/>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center min-h-screen py-8 md:py-20 px-4 md:px-6">
        {/* Left Section - Hacker Character */}
        <div className="flex justify-center lg:justify-start relative mb-8 lg:mb-0">
          <div className="relative">
            {/* Glowing Effect Behind Character */}
            <div className="absolute inset-0 bg-green-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
            
            <Image
              src="/assets/img/home-1/hero/CharHacker.png"
              alt="Cyber Hacker"
              width={400}
              height={400}
              className="relative z-10 drop-shadow-2xl w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px] object-contain"
              priority
            />
            
            {/* Holographic UI Elements Around Character - Responsive */}
            <div className="absolute top-4 -left-4 md:top-10 md:-left-10 w-16 h-8 md:w-20 md:h-12 border border-green-400 bg-black bg-opacity-80 backdrop-blur-sm animate-bounce">
              <div className="text-green-400 text-xs p-1 md:p-2 font-mono">HACKING...</div>
            </div>
            
            <div className="absolute bottom-16 -right-4 md:bottom-20 md:-right-10 w-12 h-12 md:w-16 md:h-16 border-2 border-green-400 rounded-full bg-black bg-opacity-80 backdrop-blur-sm">
              <div className="w-full h-full rounded-full bg-green-400 opacity-30 animate-ping"></div>
            </div>
            
            <div className="absolute top-1/2 -right-16 md:-right-20 w-20 h-6 md:w-24 md:h-8 border border-green-400 bg-black bg-opacity-80 backdrop-blur-sm">
              <div className="text-green-400 text-xs p-1 font-mono text-center">ACCESS GRANTED</div>
            </div>
          </div>
        </div>

        {/* Right Section - Content */}
        <div className="text-center lg:text-left space-y-6 md:space-y-8">
          <div className="space-y-3 md:space-y-4">
            <h6 className="text-sm md:text-lg font-medium text-gray-300 uppercase tracking-wider px-4 md:px-0">
              Your Gateway to the Ultimate Cyber Arena . . .
            </h6>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-tight uppercase tracking-tight px-4 md:px-0">
              <span className="block">Level Up Your</span>
              <span className="block text-green-400 drop-shadow-lg">Hacking Skills</span>
            </h1>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center lg:justify-start px-4 md:px-0">
            <button className="group relative px-6 py-3 md:px-8 md:py-4 bg-green-400 text-black font-bold text-base md:text-lg uppercase tracking-wider hover:bg-green-300 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-green-400/50 rounded-lg">
              <span className="relative z-10">Start Playing</span>
              <div className="absolute inset-0 bg-green-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl rounded-lg"></div>
            </button>
          </div>
          
          {/* Additional Cyberpunk Elements - Responsive */}
          <div className="flex items-center justify-center lg:justify-start space-x-4 md:space-x-8 text-green-400 text-xs md:text-sm font-mono px-4 md:px-0">
            <div className="flex items-center space-x-1 md:space-x-2">
              <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>ONLINE</span>
            </div>
            <div className="flex items-center space-x-1 md:space-x-2">
              <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>SECURE</span>
            </div>
            <div className="flex items-center space-x-1 md:space-x-2">
              <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>READY</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button - Responsive */}
      <button className="fixed bottom-4 right-4 md:bottom-8 md:right-8 w-10 h-10 md:w-12 md:h-12 bg-green-400 text-black rounded-lg hover:bg-green-300 transition-all duration-300 transform hover:scale-110 shadow-lg shadow-green-400/50 z-50">
        <svg className="w-5 h-5 md:w-6 md:h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </section>
  );
}



