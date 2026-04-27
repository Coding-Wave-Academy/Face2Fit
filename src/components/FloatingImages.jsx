import { useEffect, useState, useMemo } from 'react';

const FASHION_IMAGES = [
  'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&q=75',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&q=75',
  'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=300&q=75',
  'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=300&q=75',
  'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=300&q=75',
  'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=300&q=75',
  'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300&q=75',
  'https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=300&q=75',
];

/**
 * Floating fashion images that drift across the landing hero.
 * Creates a dynamic, magazine-like atmosphere.
 */
export default function FloatingImages() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const positions = useMemo(() => [
    { top: '5%', left: '-2%', rotate: -12, size: 160, delay: 0, duration: 18 },
    { top: '8%', right: '-1%', rotate: 8, size: 140, delay: 2, duration: 22 },
    { top: '35%', left: '-4%', rotate: -6, size: 120, delay: 4, duration: 20 },
    { top: '45%', right: '-3%', rotate: 14, size: 150, delay: 1, duration: 19 },
    { bottom: '20%', left: '2%', rotate: -10, size: 130, delay: 3, duration: 21 },
    { bottom: '15%', right: '1%', rotate: 6, size: 110, delay: 5, duration: 17 },
    { top: '70%', left: '-1%', rotate: 12, size: 100, delay: 2.5, duration: 23 },
    { top: '18%', right: '5%', rotate: -4, size: 90, delay: 3.5, duration: 16 },
  ], []);

  return (
    <div className="floating-images" aria-hidden="true">
      {FASHION_IMAGES.map((src, i) => {
        const pos = positions[i];
        const style = {
          position: 'absolute',
          top: pos.top || 'auto',
          bottom: pos.bottom || 'auto',
          left: pos.left || 'auto',
          right: pos.right || 'auto',
          width: `${pos.size}px`,
          height: `${pos.size * 1.3}px`,
          borderRadius: '16px',
          overflow: 'hidden',
          opacity: loaded ? 0.12 : 0,
          transform: `rotate(${pos.rotate}deg) translateY(0px)`,
          transition: `opacity 1.2s ease ${pos.delay * 0.3}s`,
          animation: loaded
            ? `floatingImage ${pos.duration}s ease-in-out ${pos.delay}s infinite`
            : 'none',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          zIndex: 0,
        };

        return (
          <div key={i} style={style}>
            <img
              src={src}
              alt=""
              loading="lazy"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'grayscale(40%) brightness(0.7)',
              }}
            />
          </div>
        );
      })}

      <style>{`
        .floating-images {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
          z-index: 0;
        }

        @keyframes floatingImage {
          0%, 100% {
            transform: rotate(var(--rot, 0deg)) translateY(0px);
          }
          25% {
            transform: rotate(var(--rot, 0deg)) translateY(-15px) translateX(5px);
          }
          50% {
            transform: rotate(var(--rot, 0deg)) translateY(-8px) translateX(-3px);
          }
          75% {
            transform: rotate(var(--rot, 0deg)) translateY(-20px) translateX(2px);
          }
        }

        @media (max-width: 768px) {
          .floating-images > div {
            opacity: 0.06 !important;
          }
          .floating-images > div:nth-child(n+5) {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
