import React from 'react';

interface ButterflyProps {
  color: string;
  size?: number;
  style?: React.CSSProperties;
  className?: string;
}

const Butterfly: React.FC<ButterflyProps> = ({ 
  color, 
  size = 32, 
  style,
  className = ''
}) => (
  <div 
    className={`animate-flutter ${className}`}
    style={style}
  >
    <svg 
      width={size} 
      height={size * 0.75} 
      viewBox="0 0 40 30" 
      className="drop-shadow-md"
    >
      {/* Left wing */}
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="11"
        fill={color}
        opacity="0.9"
        className="animate-wing-flap origin-right"
      />
      {/* Right wing */}
      <ellipse
        cx="28"
        cy="12"
        rx="10"
        ry="11"
        fill={color}
        opacity="0.9"
        className="animate-wing-flap origin-left"
        style={{ animationDelay: '0.1s' }}
      />
      {/* Lower left wing */}
      <ellipse
        cx="10"
        cy="20"
        rx="7"
        ry="8"
        fill={color}
        opacity="0.7"
        className="animate-wing-flap origin-right"
      />
      {/* Lower right wing */}
      <ellipse
        cx="30"
        cy="20"
        rx="7"
        ry="8"
        fill={color}
        opacity="0.7"
        className="animate-wing-flap origin-left"
        style={{ animationDelay: '0.1s' }}
      />
      {/* Body */}
      <ellipse cx="20" cy="15" rx="2" ry="12" fill="#4a3728" />
      {/* Antennae */}
      <path d="M19 4 Q16 0 14 2" stroke="#4a3728" strokeWidth="1" fill="none" />
      <path d="M21 4 Q24 0 26 2" stroke="#4a3728" strokeWidth="1" fill="none" />
    </svg>
  </div>
);

interface ButterfliesProps {
  count?: number;
}

const Butterflies: React.FC<ButterfliesProps> = ({ count = 5 }) => {
  const colors = ['#f9a8d4', '#c4b5fd', '#93c5fd', '#86efac', '#fcd34d'];
  
  const butterflies = React.useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      color: colors[i % colors.length],
      left: `${15 + Math.random() * 70}%`,
      top: `${20 + Math.random() * 50}%`,
      delay: Math.random() * 3,
      size: 28 + Math.random() * 16,
    }));
  }, [count]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {butterflies.map((butterfly) => (
        <Butterfly
          key={butterfly.id}
          color={butterfly.color}
          size={butterfly.size}
          className="absolute"
          style={{
            left: butterfly.left,
            top: butterfly.top,
            animationDelay: `${butterfly.delay}s`,
          }}
        />
      ))}
    </div>
  );
};

export default Butterflies;
