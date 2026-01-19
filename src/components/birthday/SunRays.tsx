import React from 'react';

const SunRays: React.FC = () => {
  return (
    <div className="absolute top-0 right-0 w-96 h-96 pointer-events-none overflow-hidden">
      <div className="absolute -top-20 -right-20 w-80 h-80">
        {/* Sun glow */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-sunshine via-sunshine-deep/40 to-transparent opacity-60 animate-pulse-glow" />
        
        {/* Sun rays */}
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full animate-sunray"
        >
          <defs>
            <linearGradient id="rayGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fef08a" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
            <rect
              key={angle}
              x="100"
              y="95"
              width="100"
              height="10"
              fill="url(#rayGradient)"
              transform={`rotate(${angle} 100 100)`}
              opacity="0.5"
            />
          ))}
        </svg>
      </div>
    </div>
  );
};

export default SunRays;
