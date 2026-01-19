import React, { ReactNode } from 'react';

interface MemoryCardProps {
  title: string;
  icon?: ReactNode;
  delay?: number;
  rotation?: number;
  className?: string;
}

const MemoryCard: React.FC<MemoryCardProps> = ({
  title,
  icon,
  delay = 0,
  rotation = 0,
  className = '',
}) => {
  return (
    <div
      className={`group animate-fade-in-up ${className}`}
      style={{ 
        animationDelay: `${delay}s`,
        animationFillMode: 'both',
      }}
    >
      <div
        className="relative bg-white p-4 rounded-lg shadow-card hover-lift transition-all duration-300 border-4 border-white"
        style={{
          transform: `rotate(${rotation}deg)`,
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06), inset 0 0 0 1px rgba(0, 0, 0, 0.05)',
        }}
      >
        {/* Polaroid style photo area */}
        <div className="w-40 h-40 md:w-48 md:h-48 bg-gradient-to-br from-sky via-meadow/30 to-blossom/20 rounded-sm mb-3 flex items-center justify-center overflow-hidden">
          <div className="group-hover:scale-110 transition-transform duration-300">
            {icon}
          </div>
        </div>
        
        {/* Caption */}
        <p className="text-center font-handwritten text-xl md:text-2xl text-foreground">
          {title}
        </p>
        
        {/* Decorative tape */}
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-4 bg-sunshine/80 rotate-2" />
      </div>
    </div>
  );
};

export default MemoryCard;
