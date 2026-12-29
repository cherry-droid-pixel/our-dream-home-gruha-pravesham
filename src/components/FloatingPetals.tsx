import React, { useMemo } from 'react';

interface FloatingPetalsProps {
  variant?: 'gold-dust' | 'petals' | 'mixed';
  density?: 'light' | 'medium';
  className?: string;
}

const PETAL_COLORS = [
  'linear-gradient(135deg, #F5D5D7 0%, #DF9FA6 100%)', // blush rose
  'linear-gradient(135deg, #FDE29B 0%, #E79C35 100%)', // marigold gold
  'linear-gradient(135deg, #FAF0D7 0%, #D9B664 100%)', // champagne gold
  'linear-gradient(135deg, #F7E8D0 0%, #E3C29F 100%)', // soft ivory jasmine
];

export const FloatingPetals: React.FC<FloatingPetalsProps> = ({
  variant = 'mixed',
  density = 'light',
  className = '',
}) => {
  const petalCount = density === 'medium' ? 14 : 9;
  const dustCount = density === 'medium' ? 20 : 12;

  const petals = useMemo(
    () =>
      Array.from({ length: petalCount }).map((_, idx) => ({
        id: `p-${idx}`,
        left: `${(idx * 97) % 100}%`,
        size: 10 + (idx % 4) * 4,
        color: PETAL_COLORS[idx % PETAL_COLORS.length],
        duration: `${13 + (idx % 6) * 2.6}s`,
        delay: `-${(idx * 2.3) % 15}s`,
        sway: `${idx % 2 === 0 ? '' : '-'}${35 + (idx % 5) * 16}px`,
        rot: `${220 + (idx % 4) * 90}deg`,
        opacity: 0.42 + (idx % 3) * 0.14,
      })),
    [petalCount]
  );

  const dust = useMemo(
    () =>
      Array.from({ length: dustCount }).map((_, idx) => ({
        id: `d-${idx}`,
        left: `${(idx * 53 + 7) % 98}%`,
        top: `${(idx * 37 + 11) % 94}%`,
        size: 2.5 + (idx % 3) * 1.6,
        duration: `${4.5 + (idx % 5) * 1.2}s`,
        delay: `-${(idx * 1.1) % 6}s`,
        dx: `${idx % 2 === 0 ? '' : '-'}${10 + (idx % 4) * 6}px`,
      })),
    [dustCount]
  );

  return (
    <div
      className={`pointer-events-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {(variant === 'petals' || variant === 'mixed') &&
        petals.map((p) => (
          <span
            key={p.id}
            className="petal-animate absolute top-0 block rounded-tl-full rounded-br-full rounded-tr-[40%] rounded-bl-[20%]"
            style={
              {
                left: p.left,
                width: `${p.size}px`,
                height: `${p.size * 0.72}px`,
                background: p.color,
                boxShadow: '0 2px 6px rgba(154, 116, 40, 0.18)',
                '--petal-duration': p.duration,
                '--petal-delay': p.delay,
                '--petal-sway': p.sway,
                '--petal-rot': p.rot,
                '--petal-opacity': String(p.opacity),
              } as React.CSSProperties
            }
          />
        ))}

      {(variant === 'gold-dust' || variant === 'mixed') &&
        dust.map((d) => (
          <span
            key={d.id}
            className="dust-animate absolute block rounded-full"
            style={
              {
                left: d.left,
                top: d.top,
                width: `${d.size}px`,
                height: `${d.size}px`,
                background: 'radial-gradient(circle, #FFF3C4 0%, #D4AE55 60%, transparent 100%)',
                boxShadow: '0 0 8px rgba(233, 207, 139, 0.75)',
                '--dust-duration': d.duration,
                '--dust-delay': d.delay,
                '--dust-dx': d.dx,
              } as React.CSSProperties
            }
          />
        ))}
    </div>
  );
};
