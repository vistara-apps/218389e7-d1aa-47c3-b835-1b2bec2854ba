'use client';

import { useState, useEffect } from 'react';

interface HeroProps {
  onNavigate: (section: 'home' | 'wizard' | 'claim' | 'badges') => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00d4ff]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className={`transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            <span className="text-fg">Webout leir in your</span>
            <br />
            <span className="text-fg">your </span>
            <span className="glow-text text-6xl lg:text-7xl">$BLU serving</span>
          </h1>
          
          <p className="text-lg text-fg/70 mb-8 max-w-xl">
            Your utility token for memes and vibes. Turn any app into a meme with no effort.
          </p>

          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => onNavigate('wizard')}
              className="btn-primary"
            >
              Turn it BLU
            </button>
            <button 
              onClick={() => onNavigate('claim')}
              className="btn-secondary"
            >
              Join the Hype
            </button>
          </div>

          {/* Info Box */}
          <div className="mt-12 flex items-start gap-4 p-4 rounded-lg bg-surface/50 border border-white/10">
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-sm text-fg/70">
                Join our vibrant Farcaster community! Engage with BASE blu on the one of echoing in hype and and a meme for everyone.
              </p>
              <p className="text-xs text-fg/50 mt-2">
                Let our there and the action start is your moment!
              </p>
            </div>
          </div>
        </div>

        {/* Right Content - BLU Character */}
        <div className={`relative transition-all duration-1000 delay-300 ${mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
          <div className="relative w-full max-w-md mx-auto">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#00d4ff] to-accent rounded-full blur-3xl opacity-50"></div>
            
            {/* BLU Character */}
            <div className="relative">
              <div className="w-full aspect-square rounded-full bg-gradient-to-br from-[#00d4ff] to-accent p-1">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-[#00d4ff] to-accent flex items-center justify-center">
                  {/* Smiling Face */}
                  <div className="relative w-4/5 h-4/5">
                    {/* Eyes */}
                    <div className="absolute top-1/3 left-1/4 w-12 h-16 bg-[#001a4d] rounded-full transform -rotate-12"></div>
                    <div className="absolute top-1/3 right-1/4 w-12 h-16 bg-[#001a4d] rounded-full transform rotate-12"></div>
                    
                    {/* Smile */}
                    <div className="absolute bottom-1/3 left-1/2 transform -translate-x-1/2 w-32 h-16 border-b-8 border-white rounded-b-full"></div>
                  </div>
                </div>
              </div>
              
              {/* Sparkles */}
              <div className="absolute -top-4 -right-4 w-8 h-8 text-white animate-pulse">✨</div>
              <div className="absolute top-1/4 -left-8 w-6 h-6 text-white animate-pulse" style={{ animationDelay: '0.5s' }}>✨</div>
              <div className="absolute -bottom-4 left-1/4 w-6 h-6 text-white animate-pulse" style={{ animationDelay: '1s' }}>✨</div>
              <div className="absolute bottom-1/3 -right-8 w-8 h-8 text-white animate-pulse" style={{ animationDelay: '1.5s' }}>✨</div>
            </div>

            {/* Platform Base */}
            <div className="mt-8 w-full h-24 bg-gradient-to-b from-surface to-transparent rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
