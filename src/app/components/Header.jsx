import React from 'react';
import Head from 'next/head';

const BitNowLanding = () => {
  return (
    <>
      <Head>
        <title>BitNow - Digital Decentralized Crypto Currency</title>
        <meta name="description" content="BitNow cryptocurrency platform" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white overflow-hidden">
        {/* Header */}
        <header className="relative z-50 px-4 sm:px-6 lg:px-8 py-6">
          <nav className="flex items-center justify-between max-w-7xl mx-auto">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">B</span>
              </div>
              <span className="text-xl font-bold">BitNow</span>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors">Home</a>
              <a href="#" className="hover:text-blue-300 transition-colors">About Us</a>
              <a href="#" className="hover:text-blue-300 transition-colors">Services</a>
              <a href="#" className="hover:text-blue-300 transition-colors">Page</a>
              <a href="#" className="hover:text-blue-300 transition-colors">News</a>
              <a href="#" className="hover:text-blue-300 transition-colors">Contact Us</a>
            </nav>
            
            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-full transition-colors">
              Get Started
            </button>
          </nav>
        </header>

        {/* Main Content */}
        <main className="relative px-4 sm:px-6 lg:px-8 py-12">
          {/* Background Circuit Pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 border-2 border-cyan-400 rounded-full animate-pulse"></div>
            <div className="absolute top-1/3 right-1/4 w-48 h-48 border border-cyan-400 rounded-full animate-ping"></div>
            <div className="absolute bottom-1/4 left-1/3 w-32 h-32 border border-cyan-400 rounded-full animate-bounce"></div>
            
            {/* Circuit lines */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 1000">
              <defs>
                <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                  <path d="M20,20 L80,20 M20,20 L20,80 M80,20 L80,80 M20,80 L80,80" 
                        stroke="rgba(34, 211, 238, 0.3)" strokeWidth="1" fill="none"/>
                  <circle cx="20" cy="20" r="2" fill="rgba(34, 211, 238, 0.5)"/>
                  <circle cx="80" cy="20" r="2" fill="rgba(34, 211, 238, 0.5)"/>
                  <circle cx="20" cy="80" r="2" fill="rgba(34, 211, 238, 0.5)"/>
                  <circle cx="80" cy="80" r="2" fill="rgba(34, 211, 238, 0.5)"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#circuit)"/>
            </svg>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
              {/* Left Content */}
              <div className="space-y-8">
                <div className="space-y-6">
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                    <span className="block">ultrices ut etiam vulputate ante congue</span>
                    <span className="block mt-4">jokichn na </span>
                    <span className="text-blue-400 animate-pulse">Lorem Ipsum</span>
                  </h1>
                  
                  {/* Animated Lorem Ipsum */}
                  <div className="relative h-16 overflow-hidden">
                    <div className="absolute inset-0 flex flex-col justify-center">
                      <div className="animate-bounce text-2xl font-semibold text-cyan-300">
                        Lorem Ipsum
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105">
                    Learn More
                  </button>
                  <button className="border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300">
                    Watch Video
                  </button>
                </div>

                {/* Animated Tags */}
                <div className="flex flex-wrap gap-4 mt-8">
                  <div className="bg-blue-600/20 backdrop-blur-sm px-4 py-2 rounded-full border border-blue-400/30 animate-pulse">
                    <span className="text-blue-300">Comprehensive Support</span>
                  </div>
                  <div className="bg-green-600/20 backdrop-blur-sm px-4 py-2 rounded-full border border-green-400/30 animate-pulse">
                    <span className="text-green-300">Sustainable Growth</span>
                  </div>
                </div>
              </div>

              {/* Right Content - Bitcoin Circle */}
              <div className="relative flex justify-center items-center">
                <div className="relative w-80 h-80 sm:w-96 sm:h-96">
                  {/* Outer rotating rings */}
                  <div className="absolute inset-0 border-2 border-cyan-400/30 rounded-full animate-spin" style={{animationDuration: '20s'}}></div>
                  <div className="absolute inset-4 border border-cyan-400/20 rounded-full animate-spin" style={{animationDuration: '15s', animationDirection: 'reverse'}}></div>
                  <div className="absolute inset-8 border border-cyan-400/10 rounded-full animate-spin" style={{animationDuration: '10s'}}></div>
                  
                  {/* Bitcoin Logo */}
                  <div className="absolute inset-16 bg-gradient-to-br from-orange-400 to-yellow-600 rounded-full flex items-center justify-center shadow-2xl">
                    <div className="text-6xl font-bold text-white">₿</div>
                  </div>
                  
                  {/* Floating text around the circle */}
                  <div className="absolute inset-0 text-xs font-mono text-cyan-300/70">
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-4">
                      BITCOIN DIGITAL DECENTRALIZED
                    </div>
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-4">
                      PEER TO PEER ELECTRONIC CASH
                    </div>
                    <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-8 -rotate-90">
                      CRYPTOCURRENCY
                    </div>
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-8 rotate-90">
                      BLOCKCHAIN
                    </div>
                  </div>
                  
                  {/* Orbiting elements */}
                  <div className="absolute inset-0 animate-spin" style={{animationDuration: '30s'}}>
                    <div className="absolute -top-2 left-1/2 w-4 h-4 bg-blue-500 rounded-full transform -translate-x-1/2"></div>
                    <div className="absolute -bottom-2 left-1/2 w-4 h-4 bg-green-500 rounded-full transform -translate-x-1/2"></div>
                    <div className="absolute -left-2 top-1/2 w-4 h-4 bg-purple-500 rounded-full transform -translate-y-1/2"></div>
                    <div className="absolute -right-2 top-1/2 w-4 h-4 bg-pink-500 rounded-full transform -translate-y-1/2"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Moving elements for comprehensive support and sustainable growth */}
          <div className="absolute bottom-20 left-0 w-full overflow-hidden">
            <div className="flex animate-marquee whitespace-nowrap">
              <span className="mx-8 text-blue-400 font-semibold">Comprehensive Support</span>
              <span className="mx-8 text-green-400 font-semibold">Sustainable Growth</span>
              <span className="mx-8 text-blue-400 font-semibold">Comprehensive Support</span>
              <span className="mx-8 text-green-400 font-semibold">Sustainable Growth</span>
              <span className="mx-8 text-blue-400 font-semibold">Comprehensive Support</span>
              <span className="mx-8 text-green-400 font-semibold">Sustainable Growth</span>
            </div>
          </div>

          {/* Footer Action Bar */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <div className="bg-white/10 backdrop-blur-md rounded-full px-6 py-3 flex items-center space-x-4">
              <button className="p-2 rounded-full bg-blue-600 hover:bg-blue-700 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                </svg>
              </button>
              <button className="p-2 rounded-full hover:bg-white/20 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
                </svg>
              </button>
              <button className="p-2 rounded-full hover:bg-white/20 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                </svg>
              </button>
              <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-full text-sm font-semibold transition-colors">
                Ask to edit
              </button>
            </div>
          </div>
        </main>

        <style jsx>{`
          @keyframes marquee {
            0% {
              transform: translate3d(100%, 0, 0);
            }
            100% {
              transform: translate3d(-100%, 0, 0);
            }
          }
          .animate-marquee {
            animation: marquee 15s linear infinite;
          }
        `}</style>
      </div>
    </>
  );
};

export default BitNowLanding;