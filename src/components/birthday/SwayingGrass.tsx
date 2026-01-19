import React from 'react';

interface GrassBladeProps {
  height: number;
  left: string;
  delay: number;
  color?: string;
}

const GrassBlade: React.FC<GrassBladeProps> = ({ height, left, delay, color = '#86efac' }) => (
  <div
    className="absolute bottom-0 animate-sway"
    style={{
      left,
      animationDelay: `${delay}s`,
      transformOrigin: 'bottom center',
    }}
  >
    <svg
      width="12"
      height={height}
      viewBox={`0 0 12 ${height}`}
      className="drop-shadow-sm"
    >
      <path
        d={`M6 ${height} Q4 ${height * 0.6} 6 ${height * 0.3} Q8 ${height * 0.1} 6 0`}
        fill={color}
        opacity="0.9"
      />
    </svg>
  </div>
);

interface SwayingGrassProps {
  density?: number;
  className?: string;
}

const SwayingGrass: React.FC<SwayingGrassProps> = ({ density = 40, className = '' }) => {
  const blades = React.useMemo(() => {
    const colors = ['#86efac', '#4ade80', '#a7f3d0', '#6ee7b7', '#bbf7d0'];
    return Array.from({ length: density }, (_, i) => ({
      id: i,
      height: 30 + Math.random() * 50,
      left: `${(i / density) * 100}%`,
      delay: Math.random() * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
  }, [density]);

  return (
    <div className={`absolute bottom-0 left-0 right-0 h-24 ${className}`}>
      {blades.map((blade) => (
        <GrassBlade
          key={blade.id}
          height={blade.height}
          left={blade.left}
          delay={blade.delay}
          color={blade.color}
        />
      ))}
    </div>
  );
};

export default SwayingGrass;
