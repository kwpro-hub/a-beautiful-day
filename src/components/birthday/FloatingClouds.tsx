import React from 'react';

interface CloudProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  delay?: number;
}

const Cloud: React.FC<CloudProps> = ({ className = '', size = 'md', delay = 0 }) => {
  const sizes = {
    sm: 'w-20 h-10',
    md: 'w-32 h-16',
    lg: 'w-48 h-24',
  };

  return (
    <div 
      className={`absolute ${sizes[size]} ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <svg viewBox="0 0 100 50" className="w-full h-full fill-white drop-shadow-lg">
        <ellipse cx="25" cy="35" rx="20" ry="15" opacity="0.9" />
        <ellipse cx="50" cy="30" rx="25" ry="18" opacity="0.95" />
        <ellipse cx="75" cy="35" rx="20" ry="15" opacity="0.9" />
        <ellipse cx="40" cy="20" rx="18" ry="14" opacity="0.85" />
        <ellipse cx="60" cy="22" rx="16" ry="12" opacity="0.85" />
      </svg>
    </div>
  );
};

const FloatingClouds: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Slow drifting clouds */}
      <Cloud 
        size="lg" 
        className="top-[10%] -left-20 animate-cloud-drift opacity-80" 
        delay={0}
      />
      <Cloud 
        size="md" 
        className="top-[20%] -left-16 animate-cloud-drift opacity-70" 
        delay={15}
      />
      <Cloud 
        size="sm" 
        className="top-[5%] -left-10 animate-cloud-drift opacity-60" 
        delay={30}
      />
      <Cloud 
        size="lg" 
        className="top-[15%] -left-24 animate-cloud-drift opacity-75" 
        delay={45}
      />
      
      {/* Floating clouds */}
      <Cloud 
        size="md" 
        className="top-[8%] left-[15%] animate-float-cloud opacity-60" 
        delay={0}
      />
      <Cloud 
        size="lg" 
        className="top-[12%] right-[10%] animate-float-cloud opacity-70" 
        delay={2}
      />
      <Cloud 
        size="sm" 
        className="top-[25%] left-[40%] animate-float-cloud opacity-50" 
        delay={4}
      />
    </div>
  );
};

export default FloatingClouds;
