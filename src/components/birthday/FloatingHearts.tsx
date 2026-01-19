import React, { useState } from 'react';

interface Heart {
  id: number;
  x: number;
  y: number;
}

interface FloatingHeartsProps {
  trigger: boolean;
}

const FloatingHearts: React.FC<FloatingHeartsProps> = ({ trigger }) => {
  const [hearts, setHearts] = useState<Heart[]>([]);

  React.useEffect(() => {
    if (trigger) {
      const newHearts = Array.from({ length: 12 }, (_, i) => ({
        id: Date.now() + i,
        x: 40 + Math.random() * 20,
        y: 50,
      }));
      setHearts(newHearts);

      // Clear after animation
      const timer = setTimeout(() => setHearts([]), 2500);
      return () => clearTimeout(timer);
    }
  }, [trigger]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {hearts.map((heart, index) => (
        <div
          key={heart.id}
          className="absolute animate-heart-float"
          style={{
            left: `${heart.x + (index - 6) * 5}%`,
            top: `${heart.y}%`,
            animationDelay: `${index * 0.1}s`,
          }}
        >
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="#f472b6"
            className="drop-shadow-lg"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      ))}
    </div>
  );
};

export default FloatingHearts;
