import React from 'react';

interface LeafProps {
  style: React.CSSProperties;
  reverse?: boolean;
}

const Leaf: React.FC<LeafProps> = ({ style, reverse }) => (
  <div
    className={`absolute ${reverse ? 'animate-float-leaf-reverse' : 'animate-float-leaf'}`}
    style={style}
  >
    <svg width="24" height="32" viewBox="0 0 24 32" className="drop-shadow-md">
      <path
        d="M12 0 C6 8 2 16 4 24 C6 28 10 30 12 32 C14 30 18 28 20 24 C22 16 18 8 12 0"
        fill="url(#leafGradient)"
        opacity="0.85"
      />
      <path
        d="M12 4 L12 28"
        stroke="#166534"
        strokeWidth="1"
        opacity="0.5"
      />
      <defs>
        <linearGradient id="leafGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#86efac" />
          <stop offset="100%" stopColor="#22c55e" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

interface FloatingLeavesProps {
  count?: number;
}

const FloatingLeaves: React.FC<FloatingLeavesProps> = ({ count = 8 }) => {
  const leaves = React.useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 10,
      duration: 12 + Math.random() * 8,
      reverse: Math.random() > 0.5,
      scale: 0.6 + Math.random() * 0.6,
    }));
  }, [count]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {leaves.map((leaf) => (
        <Leaf
          key={leaf.id}
          reverse={leaf.reverse}
          style={{
            left: leaf.left,
            animationDelay: `${leaf.delay}s`,
            animationDuration: `${leaf.duration}s`,
            transform: `scale(${leaf.scale})`,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingLeaves;
