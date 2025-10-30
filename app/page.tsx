'use client';

import { useEffect, useState } from 'react';
import { sdk } from '@farcaster/miniapp-sdk';
import { Sparkles, Zap, Trophy, Share2 } from 'lucide-react';
import { Hero } from './components/Hero';
import { FeatureCard } from './components/FeatureCard';
import { MemeWizard } from './components/MemeWizard';
import { ClaimSection } from './components/ClaimSection';
import { BadgeGallery } from './components/BadgeGallery';

export default function Home() {
  const [isReady, setIsReady] = useState(false);
  const [activeSection, setActiveSection] = useState<'home' | 'wizard' | 'claim' | 'badges'>('home');

  useEffect(() => {
    // CRITICAL: Call sdk.actions.ready() to prevent infinite loading
    sdk.actions.ready();
    setIsReady(true);
  }, []);

  if (!isReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-fg text-lg">Loading $BLU...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-bg">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00d4ff] to-accent"></div>
              <span className="text-xl font-bold text-fg">$BASE Coin</span>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setActiveSection('home')}
                className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                  activeSection === 'home' ? 'bg-accent text-white' : 'text-fg/70 hover:text-fg'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => setActiveSection('wizard')}
                className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                  activeSection === 'wizard' ? 'bg-accent text-white' : 'text-fg/70 hover:text-fg'
                }`}
              >
                Meme Wizard
              </button>
              <button
                onClick={() => setActiveSection('claim')}
                className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                  activeSection === 'claim' ? 'bg-accent text-white' : 'text-fg/70 hover:text-fg'
                }`}
              >
                Claim
              </button>
              <button
                onClick={() => setActiveSection('badges')}
                className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                  activeSection === 'badges' ? 'bg-accent text-white' : 'text-fg/70 hover:text-fg'
                }`}
              >
                Badges
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="pt-20">
        {activeSection === 'home' && (
          <>
            <Hero onNavigate={setActiveSection} />
            
            {/* Features Section */}
            <section className="py-20 px-6">
              <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-4 text-fg">
                  Why <span className="glow-text">$BLU</span>?
                </h2>
                <p className="text-center text-fg/70 mb-12 max-w-2xl mx-auto">
                  Your utility token for memes and vibes. Turn any app into a meme with no effort.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <FeatureCard
                    icon={<Sparkles className="w-8 h-8" />}
                    title="BLU Frame Campaigns"
                    description="Interactive Farcaster Frames for instant meme generation and sharing"
                  />
                  <FeatureCard
                    icon={<Zap className="w-8 h-8" />}
                    title="Gasless Claims"
                    description="Claim free $BLU with zero gas fees. Onboarding made simple."
                  />
                  <FeatureCard
                    icon={<Trophy className="w-8 h-8" />}
                    title="Loyalty Badges"
                    description="Earn on-chain badges for being an early adopter and top spreader"
                  />
                  <FeatureCard
                    icon={<Share2 className="w-8 h-8" />}
                    title="Meme Wizard"
                    description="Create and share BLU-themed memes directly to Farcaster"
                  />
                </div>
              </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 px-6 bg-surface/50">
              <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                  <div>
                    <div className="text-5xl font-bold text-accent mb-2">10K+</div>
                    <div className="text-fg/70">Active Spreaders</div>
                  </div>
                  <div>
                    <div className="text-5xl font-bold text-accent mb-2">50K+</div>
                    <div className="text-fg/70">Memes Created</div>
                  </div>
                  <div>
                    <div className="text-5xl font-bold text-accent mb-2">100K+</div>
                    <div className="text-fg/70">$BLU Claimed</div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {activeSection === 'wizard' && <MemeWizard />}
        {activeSection === 'claim' && <ClaimSection />}
        {activeSection === 'badges' && <BadgeGallery />}
      </div>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-fg/50 text-sm">
            © 2024 $BLU Meme Spreader. Built on Base with ❤️
          </p>
        </div>
      </footer>
    </main>
  );
}
