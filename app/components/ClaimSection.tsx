'use client';

import { useState } from 'react';
import { Gift, Zap, CheckCircle2 } from 'lucide-react';

export function ClaimSection() {
  const [claimed, setClaimed] = useState(false);
  const [claiming, setClaiming] = useState(false);

  const handleClaim = async () => {
    setClaiming(true);
    // Simulate claim transaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    setClaimed(true);
    setClaiming(false);
  };

  return (
    <section className="min-h-screen py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 text-fg">
            Claim Your <span className="glow-text">$BLU</span>
          </h1>
          <p className="text-fg/70 text-lg">
            Get started with free $BLU tokens. No gas fees required!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Claim Card */}
          <div className="card">
            <div className="text-center mb-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#00d4ff] to-accent mx-auto mb-4 flex items-center justify-center">
                <Gift className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-fg mb-2">1,000 $BLU</h2>
              <p className="text-fg/70">Welcome bonus for new users</p>
            </div>

            {!claimed ? (
              <button
                onClick={handleClaim}
                disabled={claiming}
                className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {claiming ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Claiming...
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5" />
                    Claim Free $BLU
                  </>
                )}
              </button>
            ) : (
              <div className="text-center p-6 bg-green-500/10 border border-green-500/30 rounded-lg">
                <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-2" />
                <p className="text-green-500 font-semibold">Successfully Claimed!</p>
                <p className="text-fg/70 text-sm mt-2">1,000 $BLU has been added to your wallet</p>
              </div>
            )}

            <div className="mt-6 p-4 bg-surface/50 rounded-lg">
              <h3 className="font-semibold text-fg mb-2 flex items-center gap-2">
                <Zap className="w-4 h-4 text-accent" />
                Gasless Transaction
              </h3>
              <p className="text-sm text-fg/70">
                This transaction is sponsored by the $BLU treasury. You don't need any ETH for gas!
              </p>
            </div>
          </div>

          {/* Info Cards */}
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-xl font-semibold mb-4 text-fg">How It Works</h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 text-accent font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-fg mb-1">Connect Wallet</h4>
                    <p className="text-sm text-fg/70">Link your Coinbase Wallet or any Web3 wallet</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 text-accent font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-fg mb-1">Claim Tokens</h4>
                    <p className="text-sm text-fg/70">Click the claim button - no gas fees!</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 text-accent font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-fg mb-1">Start Spreading</h4>
                    <p className="text-sm text-fg/70">Create memes and earn more $BLU</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card bg-accent/10 border-accent/30">
              <h3 className="text-xl font-semibold mb-4 text-fg">Earn More $BLU</h3>
              <ul className="space-y-2 text-sm text-fg/70">
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>Create and share memes: <strong className="text-fg">100 $BLU</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>Refer a friend: <strong className="text-fg">500 $BLU</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>Daily login: <strong className="text-fg">50 $BLU</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent">•</span>
                  <span>Viral meme (1K+ likes): <strong className="text-fg">1,000 $BLU</strong></span>
                </li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold mb-2 text-fg">Need Help?</h3>
              <p className="text-sm text-fg/70 mb-4">
                Join our community for support and updates
              </p>
              <div className="flex gap-2">
                <button className="flex-1 px-4 py-2 rounded-lg bg-surface border border-white/10 text-fg hover:border-accent transition-colors duration-200">
                  Discord
                </button>
                <button className="flex-1 px-4 py-2 rounded-lg bg-surface border border-white/10 text-fg hover:border-accent transition-colors duration-200">
                  Telegram
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
