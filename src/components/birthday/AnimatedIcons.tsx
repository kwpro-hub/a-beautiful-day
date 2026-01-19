import { motion } from 'framer-motion';

// Realistic Cherry Blossom
export const CherryBlossom = ({ size = 48, className = "" }: { size?: number; className?: string }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    className={className}
    animate={{ rotate: [0, 10, -10, 0] }}
    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
  >
    <defs>
      <radialGradient id="petalGrad" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fce7f3" />
        <stop offset="50%" stopColor="#f9a8d4" />
        <stop offset="100%" stopColor="#ec4899" />
      </radialGradient>
      <radialGradient id="centerGrad" cx="50%" cy="50%">
        <stop offset="0%" stopColor="#fef08a" />
        <stop offset="100%" stopColor="#eab308" />
      </radialGradient>
    </defs>
    {[0, 72, 144, 216, 288].map((angle, i) => (
      <motion.ellipse
        key={i}
        cx="32"
        cy="18"
        rx="10"
        ry="16"
        fill="url(#petalGrad)"
        transform={`rotate(${angle} 32 32)`}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 2, delay: i * 0.2 }}
        style={{ filter: "drop-shadow(0 2px 4px rgba(236, 72, 153, 0.3))" }}
      />
    ))}
    <circle cx="32" cy="32" r="8" fill="url(#centerGrad)" />
    <circle cx="30" cy="30" r="2" fill="#fef9c3" opacity="0.8" />
  </motion.svg>
);

// Realistic Birthday Cake
export const BirthdayCake = ({ size = 48, className = "" }: { size?: number; className?: string }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    className={className}
  >
    <defs>
      <linearGradient id="cakeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fef3c7" />
        <stop offset="100%" stopColor="#d97706" />
      </linearGradient>
      <linearGradient id="frostingGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fbcfe8" />
        <stop offset="100%" stopColor="#ec4899" />
      </linearGradient>
      <linearGradient id="flameGrad" x1="0%" y1="100%" x2="0%" y2="0%">
        <stop offset="0%" stopColor="#f97316" />
        <stop offset="50%" stopColor="#facc15" />
        <stop offset="100%" stopColor="#fef9c3" />
      </linearGradient>
    </defs>
    {/* Cake base */}
    <rect x="12" y="36" width="40" height="20" rx="4" fill="url(#cakeGrad)" />
    {/* Frosting */}
    <path d="M12 40 Q17 32 22 40 Q27 32 32 40 Q37 32 42 40 Q47 32 52 40 L52 36 L12 36 Z" fill="url(#frostingGrad)" />
    {/* Candle */}
    <rect x="30" y="20" width="4" height="16" fill="#a78bfa" rx="1" />
    {/* Flame */}
    <motion.path
      d="M32 8 Q28 14 30 18 Q32 20 34 18 Q36 14 32 8"
      fill="url(#flameGrad)"
      animate={{ 
        scaleY: [1, 1.2, 0.9, 1.1, 1],
        scaleX: [1, 0.9, 1.1, 0.95, 1]
      }}
      transition={{ repeat: Infinity, duration: 0.5 }}
      style={{ transformOrigin: "32px 18px" }}
    />
    {/* Flame glow */}
    <motion.circle
      cx="32"
      cy="14"
      r="6"
      fill="#fef08a"
      opacity="0.3"
      animate={{ r: [6, 8, 6], opacity: [0.3, 0.5, 0.3] }}
      transition={{ repeat: Infinity, duration: 0.5 }}
    />
  </motion.svg>
);

// Realistic Heart
export const AnimatedHeart = ({ size = 48, className = "" }: { size?: number; className?: string }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    className={className}
    animate={{ scale: [1, 1.1, 1] }}
    transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
  >
    <defs>
      <radialGradient id="heartGrad" cx="30%" cy="30%">
        <stop offset="0%" stopColor="#fda4af" />
        <stop offset="50%" stopColor="#f43f5e" />
        <stop offset="100%" stopColor="#be123c" />
      </radialGradient>
      <filter id="heartGlow">
        <feGaussianBlur stdDeviation="2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <motion.path
      d="M32 56 C16 44 8 34 8 24 C8 16 14 10 22 10 C26 10 30 12 32 16 C34 12 38 10 42 10 C50 10 56 16 56 24 C56 34 48 44 32 56"
      fill="url(#heartGrad)"
      filter="url(#heartGlow)"
    />
    <ellipse cx="22" cy="22" rx="6" ry="4" fill="#fecdd3" opacity="0.6" />
  </motion.svg>
);

// Realistic Sparkle Star
export const SparkleStars = ({ size = 48, className = "" }: { size?: number; className?: string }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    className={className}
  >
    <defs>
      <linearGradient id="starGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fef9c3" />
        <stop offset="50%" stopColor="#fbbf24" />
        <stop offset="100%" stopColor="#f59e0b" />
      </linearGradient>
    </defs>
    <motion.path
      d="M32 4 L36 24 L56 28 L40 36 L44 56 L32 44 L20 56 L24 36 L8 28 L28 24 Z"
      fill="url(#starGrad)"
      animate={{ 
        rotate: [0, 15, 0, -15, 0],
        scale: [1, 1.1, 1]
      }}
      transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
      style={{ transformOrigin: "32px 32px", filter: "drop-shadow(0 0 8px rgba(251, 191, 36, 0.6))" }}
    />
    {/* Sparkle particles */}
    {[
      { x: 12, y: 12, delay: 0 },
      { x: 52, y: 16, delay: 0.3 },
      { x: 48, y: 48, delay: 0.6 },
      { x: 16, y: 44, delay: 0.9 }
    ].map((p, i) => (
      <motion.circle
        key={i}
        cx={p.x}
        cy={p.y}
        r="2"
        fill="#fef08a"
        animate={{ 
          opacity: [0, 1, 0],
          scale: [0, 1, 0]
        }}
        transition={{ repeat: Infinity, duration: 1.5, delay: p.delay }}
      />
    ))}
  </motion.svg>
);

// Realistic Gift Box
export const GiftBox = ({ size = 48, className = "" }: { size?: number; className?: string }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    className={className}
  >
    <defs>
      <linearGradient id="boxGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#c4b5fd" />
        <stop offset="100%" stopColor="#8b5cf6" />
      </linearGradient>
      <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#fda4af" />
        <stop offset="50%" stopColor="#fb7185" />
        <stop offset="100%" stopColor="#f43f5e" />
      </linearGradient>
    </defs>
    {/* Box body */}
    <rect x="10" y="28" width="44" height="28" rx="3" fill="url(#boxGrad)" />
    {/* Box lid */}
    <motion.g
      animate={{ rotate: [0, -5, 0] }}
      transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      style={{ transformOrigin: "8px 28px" }}
    >
      <rect x="8" y="20" width="48" height="10" rx="2" fill="url(#boxGrad)" />
      {/* Ribbon on lid */}
      <rect x="28" y="20" width="8" height="10" fill="url(#ribbonGrad)" />
    </motion.g>
    {/* Vertical ribbon */}
    <rect x="28" y="28" width="8" height="28" fill="url(#ribbonGrad)" />
    {/* Bow */}
    <motion.g
      animate={{ scale: [1, 1.1, 1] }}
      transition={{ repeat: Infinity, duration: 1.5 }}
      style={{ transformOrigin: "32px 20px" }}
    >
      <ellipse cx="22" cy="16" rx="10" ry="6" fill="url(#ribbonGrad)" />
      <ellipse cx="42" cy="16" rx="10" ry="6" fill="url(#ribbonGrad)" />
      <circle cx="32" cy="18" r="5" fill="#f43f5e" />
    </motion.g>
  </motion.svg>
);

// Realistic Balloon
export const Balloon = ({ size = 48, className = "", color = "#f43f5e" }: { size?: number; className?: string; color?: string }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    className={className}
    animate={{ y: [0, -5, 0], rotate: [-3, 3, -3] }}
    transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
  >
    <defs>
      <radialGradient id={`balloonGrad-${color}`} cx="30%" cy="30%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
        <stop offset="30%" stopColor={color} />
        <stop offset="100%" stopColor={color} stopOpacity="0.8" />
      </radialGradient>
    </defs>
    {/* String */}
    <path d="M32 48 Q28 54 32 60 Q36 54 32 48" stroke="#9ca3af" strokeWidth="1" fill="none" />
    {/* Balloon body */}
    <ellipse cx="32" cy="28" rx="18" ry="22" fill={`url(#balloonGrad-${color})`} />
    {/* Knot */}
    <polygon points="32,48 28,50 32,52 36,50" fill={color} />
    {/* Shine */}
    <ellipse cx="24" cy="20" rx="5" ry="8" fill="white" opacity="0.4" />
  </motion.svg>
);

// Party Popper
export const PartyPopper = ({ size = 48, className = "" }: { size?: number; className?: string }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    className={className}
  >
    <defs>
      <linearGradient id="popperGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fbbf24" />
        <stop offset="100%" stopColor="#f59e0b" />
      </linearGradient>
    </defs>
    {/* Popper cone */}
    <polygon points="8,56 24,24 32,32" fill="url(#popperGrad)" />
    <polygon points="8,56 16,48 24,56" fill="#d97706" />
    {/* Confetti pieces */}
    {[
      { x: 36, y: 20, color: "#f43f5e", delay: 0 },
      { x: 44, y: 16, color: "#8b5cf6", delay: 0.1 },
      { x: 40, y: 28, color: "#10b981", delay: 0.2 },
      { x: 52, y: 24, color: "#3b82f6", delay: 0.3 },
      { x: 48, y: 12, color: "#f59e0b", delay: 0.4 },
      { x: 32, y: 12, color: "#ec4899", delay: 0.5 },
    ].map((c, i) => (
      <motion.rect
        key={i}
        x={c.x}
        y={c.y}
        width="6"
        height="6"
        rx="1"
        fill={c.color}
        animate={{ 
          y: [c.y, c.y - 8, c.y],
          x: [c.x, c.x + (i % 2 ? 4 : -4), c.x],
          rotate: [0, 180, 360]
        }}
        transition={{ repeat: Infinity, duration: 2, delay: c.delay }}
        style={{ transformOrigin: `${c.x + 3}px ${c.y + 3}px` }}
      />
    ))}
    {/* Streamers */}
    <motion.path
      d="M28 24 Q36 18 44 22"
      stroke="#f43f5e"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
      animate={{ d: ["M28 24 Q36 18 44 22", "M28 24 Q36 14 44 20", "M28 24 Q36 18 44 22"] }}
      transition={{ repeat: Infinity, duration: 1 }}
    />
    <motion.path
      d="M30 28 Q42 22 50 28"
      stroke="#8b5cf6"
      strokeWidth="3"
      fill="none"
      strokeLinecap="round"
      animate={{ d: ["M30 28 Q42 22 50 28", "M30 28 Q42 18 50 26", "M30 28 Q42 22 50 28"] }}
      transition={{ repeat: Infinity, duration: 1.2, delay: 0.2 }}
    />
  </motion.svg>
);

// Sunshine
export const Sunshine = ({ size = 48, className = "" }: { size?: number; className?: string }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    className={className}
    animate={{ rotate: 360 }}
    transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
  >
    <defs>
      <radialGradient id="sunGrad" cx="50%" cy="50%">
        <stop offset="0%" stopColor="#fef9c3" />
        <stop offset="50%" stopColor="#fbbf24" />
        <stop offset="100%" stopColor="#f59e0b" />
      </radialGradient>
    </defs>
    {/* Sun rays */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
      <motion.rect
        key={i}
        x="30"
        y="4"
        width="4"
        height="12"
        rx="2"
        fill="#fbbf24"
        transform={`rotate(${angle} 32 32)`}
        animate={{ scaleY: [1, 1.3, 1] }}
        transition={{ repeat: Infinity, duration: 2, delay: i * 0.1 }}
        style={{ transformOrigin: "32px 32px" }}
      />
    ))}
    {/* Sun body */}
    <circle cx="32" cy="32" r="14" fill="url(#sunGrad)" />
    {/* Face */}
    <circle cx="26" cy="30" r="2" fill="#92400e" />
    <circle cx="38" cy="30" r="2" fill="#92400e" />
    <motion.path
      d="M26 36 Q32 42 38 36"
      stroke="#92400e"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      animate={{ d: ["M26 36 Q32 42 38 36", "M26 36 Q32 44 38 36", "M26 36 Q32 42 38 36"] }}
      transition={{ repeat: Infinity, duration: 2 }}
    />
  </motion.svg>
);

// Sparkling Heart (for Kind Heart)
export const SparklingHeart = ({ size = 48, className = "" }: { size?: number; className?: string }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    className={className}
  >
    <defs>
      <linearGradient id="sparkHeartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fecdd3" />
        <stop offset="50%" stopColor="#fb7185" />
        <stop offset="100%" stopColor="#e11d48" />
      </linearGradient>
    </defs>
    <motion.path
      d="M32 52 C18 42 10 34 10 26 C10 18 16 12 24 12 C28 12 30 14 32 18 C34 14 36 12 40 12 C48 12 54 18 54 26 C54 34 46 42 32 52"
      fill="url(#sparkHeartGrad)"
      animate={{ scale: [1, 1.08, 1] }}
      transition={{ repeat: Infinity, duration: 1.2 }}
      style={{ transformOrigin: "32px 32px" }}
    />
    {/* Sparkles around heart */}
    {[
      { x: 14, y: 18, delay: 0 },
      { x: 50, y: 20, delay: 0.4 },
      { x: 32, y: 8, delay: 0.8 },
    ].map((s, i) => (
      <motion.g key={i}>
        <motion.path
          d={`M${s.x} ${s.y - 4} L${s.x} ${s.y + 4} M${s.x - 4} ${s.y} L${s.x + 4} ${s.y}`}
          stroke="#fbbf24"
          strokeWidth="2"
          strokeLinecap="round"
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 1.5, delay: s.delay }}
          style={{ transformOrigin: `${s.x}px ${s.y}px` }}
        />
      </motion.g>
    ))}
  </motion.svg>
);

// Magic Wand / Beautiful Soul
export const MagicWand = ({ size = 48, className = "" }: { size?: number; className?: string }) => (
  <motion.svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    className={className}
  >
    <defs>
      <linearGradient id="wandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#c4b5fd" />
        <stop offset="100%" stopColor="#7c3aed" />
      </linearGradient>
    </defs>
    {/* Wand */}
    <motion.rect
      x="8"
      y="40"
      width="40"
      height="6"
      rx="3"
      fill="url(#wandGrad)"
      transform="rotate(-45 28 43)"
      animate={{ rotate: [-45, -42, -45] }}
      transition={{ repeat: Infinity, duration: 1.5 }}
      style={{ transformOrigin: "28px 43px" }}
    />
    {/* Star tip */}
    <motion.path
      d="M18 18 L20 24 L26 26 L22 30 L24 36 L18 32 L12 36 L14 30 L10 26 L16 24 Z"
      fill="#fbbf24"
      animate={{ scale: [1, 1.2, 1], rotate: [0, 15, 0] }}
      transition={{ repeat: Infinity, duration: 1.5 }}
      style={{ transformOrigin: "18px 27px", filter: "drop-shadow(0 0 6px rgba(251, 191, 36, 0.8))" }}
    />
    {/* Sparkle trails */}
    {[
      { x: 28, y: 20, delay: 0 },
      { x: 36, y: 28, delay: 0.2 },
      { x: 24, y: 32, delay: 0.4 },
    ].map((s, i) => (
      <motion.circle
        key={i}
        cx={s.x}
        cy={s.y}
        r="3"
        fill="#c4b5fd"
        animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 1, delay: s.delay }}
      />
    ))}
  </motion.svg>
);
