'use client';

import { Trophy, Star, Zap, Crown, Award, Target } from 'lucide-react';

const badges = [
  {
    id: 1,
    name: 'Early BLU Adopter',
    description: 'Claimed $BLU in the first week',
    icon: Star,
    rarity: 'Legendary',
    earned: true,
    color: 'from-yellow-400 to-orange-500',
  },
  {
    id: 2,
    name: 'Top Spreader',
    description: 'Shared 100+ memes',
    icon: Zap,
    rarity: 'Epic',
    earned: true,
    color: 'from-purple-400 to-pink-500',
  },
  {
    id: 3,
    name: 'Meme Master',
    description: 'Created 50+ viral memes',
    icon: Trophy,
    rarity: 'Rare',
    earned: false,
    color: 'from-blue-400 to-cyan-500',
  },
  {
    id: 4,
    name: 'BLU Whale',
    description: 'Hold 10,000+ $BLU',
    icon: Crown,
    rarity: 'Epic',
    earned: false,
    color: 'from-indigo-400 to-purple-500',
  },
  {
    id: 5,
    name: 'Community Champion',
    description: 'Referred 25+ friends',
    icon: Award,
    rarity: 'Rare',
    earned: false,
    color: 'from-green-400 to-emerald-500',
  },
  {
    id: 6,
    name: 'Daily Streaker',
    description: '30-day login streak',
    icon: Target,
    rarity: 'Common',
    earned: true,
    color: 'from-red-400 to-orange-500',
  },
];

const rarityColors = {
  Legendary: 'text-yellow-400',
  Epic: 'text-purple-400',
  Rare: 'text-blue-400',
  Common: 'text-gray-400',
};

export function BadgeGallery() {
  return (
    <section className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 text-fg">
            <span className="glow-text">BLU</span> Loyalty Badges
          </h1>
          <p className="text-fg/70 text-lg">
            Collect on-chain badges and show off your $BLU achievements
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="card text-center">
            <div className="text-4xl font-bold text-accent mb-2">3/6</div>
            <div className="text-fg/70">Badges Earned</div>
          </div>
          <div className="card text-center">
            <div className="text-4xl font-bold text-accent mb-2">2,500</div>
            <div className="text-fg/70">Badge Points</div>
          </div>
          <div className="card text-center">
            <div className="text-4xl font-bold text-accent mb-2">#127</div>
            <div className="text-fg/70">Global Rank</div>
          </div>
        </div>

        {/* Badge Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {badges.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.id}
                className={`card group cursor-pointer ${
                  !badge.earned ? 'opacity-50' : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-br ${badge.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-fg">{badge.name}</h3>
                      {badge.earned && (
                        <span className="text-green-500">✓</span>
                      )}
                    </div>
                    <p className="text-sm text-fg/70 mb-2">
                      {badge.description}
                    </p>
                    <span
                      className={`text-xs font-semibold ${
                        rarityColors[badge.rarity as keyof typeof rarityColors]
                      }`}
                    >
                      {badge.rarity}
                    </span>
                  </div>
                </div>

                {badge.earned && (
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <button className="w-full px-4 py-2 rounded-lg bg-accent/10 text-accent hover:bg-accent/20 transition-colors duration-200 text-sm font-medium">
                      Share Badge
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Upcoming Badges */}
        <div className="mt-12 card">
          <h2 className="text-2xl font-bold mb-6 text-fg">Coming Soon</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-surface/50 border border-white/10">
              <h3 className="font-semibold text-fg mb-2">🎨 NFT Creator</h3>
              <p className="text-sm text-fg/70">
                Mint your first $BLU NFT
              </p>
            </div>
            <div className="p-4 rounded-lg bg-surface/50 border border-white/10">
              <h3 className="font-semibold text-fg mb-2">🌟 Influencer</h3>
              <p className="text-sm text-fg/70">
                Reach 10K followers with $BLU content
              </p>
            </div>
            <div className="p-4 rounded-lg bg-surface/50 border border-white/10">
              <h3 className="font-semibold text-fg mb-2">💰 Liquidity Provider</h3>
              <p className="text-sm text-fg/70">
                Add liquidity to $BLU pools
              </p>
            </div>
            <div className="p-4 rounded-lg bg-surface/50 border border-white/10">
              <h3 className="font-semibold text-fg mb-2">🎯 Perfect Score</h3>
              <p className="text-sm text-fg/70">
                Complete all challenges
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
