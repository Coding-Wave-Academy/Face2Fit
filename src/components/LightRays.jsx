import { useEffect, useRef } from 'react';

/**
 * Slanted volumetric light rays coming from the top of the page,
 * sweeping in a cutting motion from right to left.
 */
export default function LightRays() {
  const containerRef = useRef(null);

  useEffect(() => {
    // We'll use CSS animations for this, but we could also do canvas if it gets complex.
    // CSS gives a very smooth, performant blur and gradient for light rays.
  }, []);

  return (
    <div className="light-rays-container" ref={containerRef} aria-hidden="true">
      <div className="light-ray light-ray--1" />
      <div className="light-ray light-ray--2" />
      <div className="light-ray light-ray--3" />
      
      <style>{`
        .light-rays-container {
          position: absolute;
          top: -10%;
          left: -20%;
          width: 140%;
          height: 120%;
          overflow: hidden;
          pointer-events: none;
          z-index: 0;
          /* Mix blend mode to make it look like actual light */
          mix-blend-mode: screen;
        }

        .light-ray {
          position: absolute;
          top: -20%;
          width: 300px;
          height: 150%;
          /* Teal/white glowing gradient fading out at the bottom */
          background: linear-gradient(
            to bottom,
            rgba(13, 115, 119, 0.4) 0%,
            rgba(17, 163, 168, 0.15) 40%,
            rgba(10, 10, 10, 0) 100%
          );
          filter: blur(40px);
          transform-origin: top center;
          /* Slanted angle */
          transform: rotate(-35deg) translateX(0);
        }

        /* Ray 1: Main thick ray */
        .light-ray--1 {
          width: 400px;
          opacity: 0.8;
          animation: sweepRightToLeft 14s ease-in-out infinite alternate;
        }

        /* Ray 2: Thinner, faster ray */
        .light-ray--2 {
          width: 150px;
          opacity: 0.5;
          background: linear-gradient(
            to bottom,
            rgba(255, 255, 255, 0.1) 0%,
            rgba(13, 115, 119, 0.2) 30%,
            rgba(10, 10, 10, 0) 100%
          );
          animation: sweepRightToLeft 10s ease-in-out infinite alternate-reverse;
          animation-delay: -2s;
        }

        /* Ray 3: Medium background ray */
        .light-ray--3 {
          width: 250px;
          opacity: 0.6;
          animation: sweepRightToLeft 18s linear infinite;
        }

        @keyframes sweepRightToLeft {
          0% {
            transform: rotate(-35deg) translateX(120vw);
          }
          100% {
            transform: rotate(-35deg) translateX(-80vw);
          }
        }
      `}</style>
    </div>
  );
}
