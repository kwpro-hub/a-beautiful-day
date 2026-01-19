import React from 'react';

interface PetalProps {
  style: React.CSSProperties;
  color: string;
}

const Petal: React.FC<PetalProps> = ({ style, color }) => (
  <div
    className="absolute animate-fall-petal"
    style={style}
  >
    <svg width="16" height="20" viewBox="0 0 16 20" className="drop-shadow-sm">
      <ellipse
        cx="8"
        cy="10"
        rx="6"
        ry="9"
        fill={color}
        opacity="0.85"
      />
      <ellipse
        cx="8"
        cy="10"
        rx="4"
        ry="6"
        fill={color}
        opacity="0.4"
      />
    </svg>
  </div>
);

interface FallingPetalsProps {
  count?: number;
  colors?: string[];
}

const FallingPetals: React.FC<FallingPetalsProps> = ({ 
  count = 15,
  colors = ['#fecdd3', '#fbcfe8', '#f9a8d4', '#fda4af', '#fbb6ce']
}) => {
  const petals = React.useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 8,
      duration: 10 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      scale: 0.5 + Math.random() * 0.8,
      rotate: Math.random() * 360,
    }));
  }, [count, colors]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {petals.map((petal) => (
        <Petal
          key={petal.id}
          color={petal.color}
          style={{
            left: petal.left,
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
            transform: `scale(${petal.scale}) rotate(${petal.rotate}deg)`,
          }}
        />
      ))}
    </div>
  );
};

export default FallingPetals;
