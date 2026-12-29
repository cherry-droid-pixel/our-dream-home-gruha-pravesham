import React from 'react';

interface OrnamentProps {
  className?: string;
}

/**
 * Graceful minimal Lord Ganesha emblem inspired by traditional Indian wedding stationery.
 */
export const GaneshaCrest: React.FC<OrnamentProps & { strokeColor?: string }> = ({
  className = 'w-14 h-16',
  strokeColor = 'url(#goldCrestGrad)',
}) => (
  <svg
    viewBox="0 0 120 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Lord Ganesha auspicious emblem"
  >
    <defs>
      <linearGradient id="goldCrestGrad" x1="15" y1="10" x2="105" y2="130" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#9A7428" />
        <stop offset="35%" stopColor="#E4C676" />
        <stop offset="55%" stopColor="#FFF0C4" />
        <stop offset="80%" stopColor="#C19A3E" />
        <stop offset="100%" stopColor="#86611A" />
      </linearGradient>
    </defs>

    {/* Crown / Mukut */}
    <path
      d="M52 24 C55 15, 65 15, 68 24 M45 31 C50 25, 70 25, 75 31 M42 38 C48 33, 72 33, 78 38"
      stroke={strokeColor}
      strokeWidth="2.3"
      strokeLinecap="round"
    />
    <circle cx="60" cy="14" r="2.2" fill={strokeColor} />

    {/* Tilak */}
    <path
      d="M56 44 C58 50, 62 50, 64 44"
      stroke={strokeColor}
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <circle cx="60" cy="44" r="1.8" fill={strokeColor} />

    {/* Left Ear */}
    <path
      d="M42 46 C26 42, 20 56, 25 69 C28 77, 36 80, 44 74"
      stroke={strokeColor}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M37 54 C31 54, 29 62, 33 68"
      stroke={strokeColor}
      strokeWidth="1.4"
      strokeLinecap="round"
      opacity="0.7"
    />

    {/* Right Ear */}
    <path
      d="M78 46 C94 42, 100 56, 95 69 C92 77, 84 80, 76 74"
      stroke={strokeColor}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M83 54 C89 54, 91 62, 87 68"
      stroke={strokeColor}
      strokeWidth="1.4"
      strokeLinecap="round"
      opacity="0.7"
    />

    {/* Eyes */}
    <path
      d="M47 58 C50 56, 54 56, 56 59 M64 59 C66 56, 70 56, 73 58"
      stroke={strokeColor}
      strokeWidth="2"
      strokeLinecap="round"
    />

    {/* Graceful Trunk curving gently right */}
    <path
      d="M56 58 C55 72, 53 84, 57 93 C61 101, 74 99, 75 91 C76 85, 70 83, 67 87"
      stroke={strokeColor}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    {/* Tusk */}
    <path
      d="M49 71 C45 73, 45 77, 48 79"
      stroke={strokeColor}
      strokeWidth="1.9"
      strokeLinecap="round"
    />

    {/* Sacred Shoulders & Torso Flourish */}
    <path
      d="M40 84 C30 92, 29 109, 43 116 C51 120, 69 120, 77 116 C91 109, 90 92, 80 84"
      stroke={strokeColor}
      strokeWidth="2.2"
      strokeLinecap="round"
    />

    {/* Lotus Base */}
    <path
      d="M34 123 C45 129, 75 129, 86 123 M44 128 C52 133, 68 133, 76 128"
      stroke={strokeColor}
      strokeWidth="1.8"
      strokeLinecap="round"
      opacity="0.85"
    />
  </svg>
);

/**
 * Intricate Antique Gold Lotus & Filigree Section Divider
 */
export const GoldLotusDivider: React.FC<OrnamentProps & { variant?: 'gold' | 'light' }> = ({
  className = 'w-64 h-8',
  variant = 'gold',
}) => {
  const stroke = variant === 'light' ? '#E9CF8B' : '#B8913E';
  const accent = variant === 'light' ? '#F6E6B7' : '#5E1626';

  return (
    <svg
      viewBox="0 0 320 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M10 20 H116" stroke={stroke} strokeWidth="0.9" opacity="0.65" />
      <path d="M204 20 H310" stroke={stroke} strokeWidth="0.9" opacity="0.65" />
      <circle cx="116" cy="20" r="2.2" fill={stroke} />
      <circle cx="204" cy="20" r="2.2" fill={stroke} />
      <circle cx="96" cy="20" r="1.4" fill={accent} opacity="0.8" />
      <circle cx="224" cy="20" r="1.4" fill={accent} opacity="0.8" />

      {/* Ornate paisley curls */}
      <path
        d="M124 20 C131 12, 141 12, 146 20 C141 28, 131 28, 124 20 Z"
        stroke={stroke}
        strokeWidth="1.1"
        fill="none"
      />
      <path
        d="M196 20 C189 12, 179 12, 174 20 C179 28, 189 28, 196 20 Z"
        stroke={stroke}
        strokeWidth="1.1"
        fill="none"
      />

      {/* Central Lotus Blossom */}
      <path
        d="M160 6 C165 13, 165 21, 160 28 C155 21, 155 13, 160 6 Z"
        stroke={stroke}
        strokeWidth="1.25"
        fill={stroke}
        fillOpacity="0.18"
      />
      <path
        d="M160 28 C152 24, 147 18, 148 11 C154 14, 158 20, 160 28 Z"
        stroke={stroke}
        strokeWidth="1.1"
        fill="none"
      />
      <path
        d="M160 28 C168 24, 173 18, 172 11 C166 14, 162 20, 160 28 Z"
        stroke={stroke}
        strokeWidth="1.1"
        fill="none"
      />
      <path
        d="M144 26 Q160 35 176 26"
        stroke={stroke}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
      <circle cx="160" cy="20" r="2.2" fill={accent} />
    </svg>
  );
};

/**
 * Delicate Botanical & Gold Temple Corner Ornament
 */
export const FloralCornerOrnament: React.FC<OrnamentProps & { color?: string }> = ({
  className = 'w-28 h-28',
  color = '#B8913E',
}) => (
  <svg
    viewBox="0 0 140 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Crisp antique frame corner */}
    <path d="M10 130 V18 C10 13.5 13.5 10 18 10 H130" stroke={color} strokeWidth="1.2" opacity="0.65" />
    <path d="M18 110 V24 C18 20.5 20.5 18 24 18 H110" stroke={color} strokeWidth="0.75" opacity="0.45" />

    {/* Botanical mango-leaf & blush blossom spray */}
    <path
      d="M20 20 C42 20, 56 32, 62 46 C48 42, 32 34, 20 20 Z"
      fill="#5D6F4E"
      fillOpacity="0.22"
      stroke="#5D6F4E"
      strokeWidth="0.85"
      strokeOpacity="0.55"
    />
    <path
      d="M20 20 C20 42, 32 56, 46 62 C42 48, 34 32, 20 20 Z"
      fill="#5D6F4E"
      fillOpacity="0.18"
      stroke="#5D6F4E"
      strokeWidth="0.85"
      strokeOpacity="0.55"
    />
    <path
      d="M26 26 C38 24, 52 14, 62 14 C56 26, 44 30, 26 26 Z"
      fill="#EAD0D2"
      fillOpacity="0.55"
      stroke="#9E4E5E"
      strokeWidth="0.7"
      strokeOpacity="0.4"
    />
    <path
      d="M26 26 C24 38, 14 52, 14 62 C26 56, 30 44, 26 26 Z"
      fill="#EAD0D2"
      fillOpacity="0.55"
      stroke="#9E4E5E"
      strokeWidth="0.7"
      strokeOpacity="0.4"
    />
    {/* Tiny lotus bloom at vertex */}
    <circle cx="22" cy="22" r="5" fill="#B8913E" fillOpacity="0.25" stroke={color} strokeWidth="1" />
    <circle cx="22" cy="22" r="2.1" fill="#5E1626" fillOpacity="0.7" />
    <circle cx="72" cy="18" r="1.6" fill={color} opacity="0.7" />
    <circle cx="18" cy="72" r="1.6" fill={color} opacity="0.7" />
    <path
      d="M78 18 C86 14, 92 14, 98 18"
      stroke={color}
      strokeWidth="0.85"
      strokeLinecap="round"
      opacity="0.55"
    />
    <path
      d="M18 78 C14 86, 14 92, 18 98"
      stroke={color}
      strokeWidth="0.85"
      strokeLinecap="round"
      opacity="0.55"
    />
  </svg>
);

/**
 * Tiny traditional brass Diya SVG icon with animated glowing flame
 */
export const SacredDiyaIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    {/* Soft radiant halo */}
    <circle cx="32" cy="22" r="14" fill="#F4D37B" fillOpacity="0.22" />
    {/* Animated Flame */}
    <g className="diya-flame">
      <path
        d="M32 10 C37 18, 39 24, 32 30 C25 24, 27 18, 32 10 Z"
        fill="#F4B642"
      />
      <path
        d="M32 16 C35 21, 35.5 24.5, 32 28 C28.5 24.5, 29 21, 32 16 Z"
        fill="#FFF6CC"
      />
    </g>
    {/* Brass lamp bowl */}
    <path
      d="M12 34 C14 45, 22 50, 32 50 C42 50, 50 45, 52 34 C44 37, 20 37, 12 34 Z"
      fill="url(#diyaBrass)"
      stroke="#8A651D"
      strokeWidth="1.2"
    />
    <ellipse cx="32" cy="34" rx="20" ry="4" fill="#C69D44" stroke="#8A651D" strokeWidth="1" />
    <path d="M23 50 L20 55 H44 L41 50" fill="#9A7428" />
    <defs>
      <linearGradient id="diyaBrass" x1="12" y1="34" x2="52" y2="50" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#9A7428" />
        <stop offset="45%" stopColor="#E6C56F" />
        <stop offset="100%" stopColor="#7C5A18" />
      </linearGradient>
    </defs>
  </svg>
);

/**
 * Decorative hanging Mango-leaf & Marigold Toran strip for section transitions
 */
export const ToranGarlandStrip: React.FC<{ className?: string }> = ({ className = 'w-full' }) => (
  <svg
    viewBox="0 0 1200 56"
    fill="none"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Gold thread */}
    <path d="M0 6 H1200" stroke="#C59D44" strokeWidth="2" />
    {/* Repeating mango leaves & golden drops */}
    {Array.from({ length: 24 }).map((_, i) => {
      const x = i * 50 + 25;
      const isMarigold = i % 3 === 1;
      return (
        <g key={i}>
          {isMarigold ? (
            <>
              <line x1={x} y1={6} x2={x} y2={38} stroke="#B8913E" strokeWidth="1" />
              <circle cx={x} cy={22} r={5.5} fill="#E59838" opacity="0.88" />
              <circle cx={x} cy={31} r={4.5} fill="#F2C25B" opacity="0.92" />
              <circle cx={x} cy={40} r={3.2} fill="#8C1E33" opacity="0.82" />
            </>
          ) : (
            <path
              d={`M${x} 6 C${x - 10} 20, ${x - 7} 36, ${x} 46 C${x + 7} 36, ${x + 10} 20, ${x} 6 Z`}
              fill="#5D6F4E"
              fillOpacity={i % 2 === 0 ? '0.68' : '0.48'}
              stroke="#3E4D33"
              strokeWidth="0.6"
              strokeOpacity="0.4"
            />
          )}
        </g>
      );
    })}
  </svg>
);
