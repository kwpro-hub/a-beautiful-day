import React, { useState, useEffect } from 'react';

interface ConfettiPiece {
  id: number;
  left: string;
  color: string;
  delay: number;
  duration: number;
  size: number;
  type: 'circle' | 'rect' | 'heart';
}

interface ConfettiProps {
  active: boolean;
  count?: number;
}

const Confetti: React.FC<ConfettiProps> = ({ active, count = 50 }) => {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  const colors = [
    '#f9a8d4', // pink
    '#c4b5fd', // purple
    '#93c5fd', // blue
    '#86efac', // green
    '#fde047', // yellow
    '#fed7aa', // peach
    '#fca5a5', // red-ish
  ];

  const types: ('circle' | 'rect' | 'heart')[] = ['circle', 'rect', 'heart'];

  useEffect(() => {
    if (active) {
      const newPieces: ConfettiPiece[] = Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 0.5,
        duration: 3 + Math.random() * 2,
        size: 8 + Math.random() * 12,
        type: types[Math.floor(Math.random() * types.length)],
      }));
      setPieces(newPieces);

      // Clear after animation
      const timer = setTimeout(() => setPieces([]), 5000);
      return () => clearTimeout(timer);
    }
  }, [active, count]);

  if (!active && pieces.length === 0) return null;

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-50">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          className="absolute top-0 animate-confetti"
          style={{
            left: piece.left,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
          }}
        >
          {piece.type === 'circle' && (
            <div
              className="rounded-full"
              style={{
                width: piece.size,
                height: piece.size,
                backgroundColor: piece.color,
              }}
            />
          )}
          {piece.type === 'rect' && (
            <div
              className="rounded-sm"
              style={{
                width: piece.size,
                height: piece.size * 0.6,
                backgroundColor: piece.color,
              }}
            />
          )}
          {piece.type === 'heart' && (
            <svg
              width={piece.size}
              height={piece.size}
              viewBox="0 0 24 24"
              fill={piece.color}
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
};

export default Confetti;
