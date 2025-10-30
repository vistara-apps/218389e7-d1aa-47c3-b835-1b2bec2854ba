'use client';

import { useState } from 'react';
import { Wand2, Download, Share2 } from 'lucide-react';
import { sdk } from '@farcaster/miniapp-sdk';

const memeTemplates = [
  { id: 1, name: 'BLU Vibes', emoji: '😎' },
  { id: 2, name: 'To The Moon', emoji: '🚀' },
  { id: 3, name: 'Diamond Hands', emoji: '💎' },
  { id: 4, name: 'WAGMI', emoji: '🤝' },
];

export function MemeWizard() {
  const [selectedTemplate, setSelectedTemplate] = useState(memeTemplates[0]);
  const [topText, setTopText] = useState('');
  const [bottomText, setBottomText] = useState('');

  const handleShare = async () => {
    try {
      await sdk.actions.composeCast({
        text: `Just created a $BLU meme! 🎨\n\n${topText}\n${bottomText}\n\nTurn it BLU! 💙`,
      });
    } catch (error) {
      console.error('Failed to share:', error);
    }
  };

  return (
    <section className="min-h-screen py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 text-fg">
            <span className="glow-text">BLU</span> Meme Wizard
          </h1>
          <p className="text-fg/70 text-lg">
            Create viral $BLU memes in seconds and share them with the world
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Meme Preview */}
          <div className="card">
            <div className="aspect-square bg-gradient-to-br from-accent to-[#00d4ff] rounded-lg flex flex-col items-center justify-between p-8 text-white">
              <div className="text-3xl font-bold text-center uppercase tracking-wider">
                {topText || 'TOP TEXT'}
              </div>
              <div className="text-8xl">{selectedTemplate.emoji}</div>
              <div className="text-3xl font-bold text-center uppercase tracking-wider">
                {bottomText || 'BOTTOM TEXT'}
              </div>
            </div>
            
            <div className="flex gap-4 mt-6">
              <button
                onClick={handleShare}
                className="flex-1 btn-primary flex items-center justify-center gap-2"
              >
                <Share2 className="w-5 h-5" />
                Share to Farcaster
              </button>
              <button className="btn-secondary flex items-center justify-center gap-2">
                <Download className="w-5 h-5" />
                Download
              </button>
            </div>
          </div>

          {/* Meme Editor */}
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-xl font-semibold mb-4 text-fg flex items-center gap-2">
                <Wand2 className="w-5 h-5 text-accent" />
                Customize Your Meme
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-fg/70 mb-2">
                    Template
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {memeTemplates.map((template) => (
                      <button
                        key={template.id}
                        onClick={() => setSelectedTemplate(template)}
                        className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                          selectedTemplate.id === template.id
                            ? 'border-accent bg-accent/10'
                            : 'border-white/10 hover:border-accent/50'
                        }`}
                      >
                        <div className="text-3xl mb-2">{template.emoji}</div>
                        <div className="text-sm text-fg">{template.name}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-fg/70 mb-2">
                    Top Text
                  </label>
                  <input
                    type="text"
                    value={topText}
                    onChange={(e) => setTopText(e.target.value)}
                    placeholder="Enter top text..."
                    className="w-full px-4 py-3 rounded-lg bg-surface border border-white/10 text-fg placeholder:text-fg/30 focus:outline-none focus:border-accent transition-colors duration-200"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-fg/70 mb-2">
                    Bottom Text
                  </label>
                  <input
                    type="text"
                    value={bottomText}
                    onChange={(e) => setBottomText(e.target.value)}
                    placeholder="Enter bottom text..."
                    className="w-full px-4 py-3 rounded-lg bg-surface border border-white/10 text-fg placeholder:text-fg/30 focus:outline-none focus:border-accent transition-colors duration-200"
                  />
                </div>
              </div>
            </div>

            <div className="card bg-accent/10 border-accent/30">
              <h4 className="font-semibold text-fg mb-2">💡 Pro Tips</h4>
              <ul className="text-sm text-fg/70 space-y-1">
                <li>• Keep text short and punchy</li>
                <li>• Use ALL CAPS for maximum impact</li>
                <li>• Share during peak hours for more engagement</li>
                <li>• Tag @blu for a chance to be featured</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
