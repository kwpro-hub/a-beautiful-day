import React, { useState } from 'react';

interface InteractiveFlowerProps {
  wish: string;
  color: string;
  delay?: number;
  className?: string;
}

const InteractiveFlower: React.FC<InteractiveFlowerProps> = ({
  wish,
  color,
  delay = 0,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showWish, setShowWish] = useState(false);

  const handleClick = () => {
    if (!isOpen) {
      setIsOpen(true);
      setTimeout(() => setShowWish(true), 400);
    } else {
      setShowWish(false);
      setTimeout(() => setIsOpen(false), 300);
    }
  };

  const petalColors: Record<string, { main: string; accent: string }> = {
    pink: { main: '#f9a8d4', accent: '#ec4899' },
    purple: { main: '#c4b5fd', accent: '#8b5cf6' },
    yellow: { main: '#fde047', accent: '#eab308' },
    blue: { main: '#93c5fd', accent: '#3b82f6' },
    peach: { main: '#fed7aa', accent: '#f97316' },
  };

  const { main, accent } = petalColors[color] || petalColors.pink;

  return (
    <div 
      className={`relative cursor-pointer group ${className}`}
      style={{ animationDelay: `${delay}s` }}
      onClick={handleClick}
    >
      {/* Flower */}
      <div className={`transition-transform duration-500 ${isOpen ? 'scale-110' : 'hover:scale-105'}`}>
        <svg width="80" height="100" viewBox="0 0 80 100" className="drop-shadow-lg">
          {/* Stem */}
          <path
            d="M40 100 Q38 80 40 60"
            stroke="#22c55e"
            strokeWidth="4"
            fill="none"
            className="animate-sway-slow"
          />
          {/* Leaves */}
          <path
            d="M40 80 Q30 75 25 85 Q35 82 40 80"
            fill="#4ade80"
          />
          <path
            d="M40 70 Q50 65 55 75 Q45 72 40 70"
            fill="#4ade80"
          />
          
          {/* Petals - animate on open */}
          <g className={`transition-all duration-500 origin-center ${isOpen ? 'scale-100 opacity-100' : 'scale-75 opacity-90'}`}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
              <ellipse
                key={angle}
                cx="40"
                cy="35"
                rx="8"
                ry="18"
                fill={main}
                stroke={accent}
                strokeWidth="1"
                transform={`rotate(${angle} 40 35) translate(0 -12)`}
                style={{
                  transition: 'all 0.5s ease',
                  transitionDelay: `${i * 0.05}s`,
                  opacity: isOpen ? 1 : 0.8,
                }}
              />
            ))}
          </g>
          
          {/* Center */}
          <circle
            cx="40"
            cy="35"
            r={isOpen ? 12 : 10}
            fill="#fbbf24"
            stroke="#f59e0b"
            strokeWidth="2"
            className="transition-all duration-300"
          />
          
          {/* Sparkles when open */}
          {isOpen && (
            <>
              <circle cx="25" cy="20" r="2" fill="#fef08a" className="animate-sparkle" />
              <circle cx="55" cy="25" r="2" fill="#fef08a" className="animate-sparkle" style={{ animationDelay: '0.3s' }} />
              <circle cx="30" cy="50" r="2" fill="#fef08a" className="animate-sparkle" style={{ animationDelay: '0.6s' }} />
            </>
          )}
        </svg>
      </div>

      {/* Wish bubble */}
      {showWish && (
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 min-w-[180px] animate-fade-in-scale">
          <div className="bg-white/95 backdrop-blur-sm px-4 py-3 rounded-2xl shadow-card border border-blossom/30">
            <p className="text-sm text-center text-foreground font-medium whitespace-nowrap">
              {wish}
            </p>
          </div>
          {/* Arrow */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white/95 rotate-45 border-r border-b border-blossom/30" />
        </div>
      )}

      {/* Hover hint */}
      {!isOpen && (
        <p className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Click me! ✨
        </p>
      )}
    </div>
  );
};

export default InteractiveFlower;
