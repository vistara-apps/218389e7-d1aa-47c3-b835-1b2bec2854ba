'use client';

import { type ReactNode } from 'react';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="card group cursor-pointer">
      <div className="w-16 h-16 rounded-xl bg-accent/10 flex items-center justify-center mb-4 text-accent group-hover:scale-110 transition-transform duration-200">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2 text-fg">{title}</h3>
      <p className="text-fg/70 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
