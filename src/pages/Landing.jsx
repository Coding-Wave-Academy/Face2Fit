import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import FloatingImages from '../components/FloatingImages';
import LightRays from '../components/LightRays';

export default function Landing() {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
  }, []);

  return (
    <div className="landing" style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.6s ease' }}>
      <LightRays />
      <FloatingImages />
      {/* Animated background */}
      <div className="landing__bg">
        <div className="landing__orb landing__orb--1" />
        <div className="landing__orb landing__orb--2" />
        <div className="landing__orb landing__orb--3" />
      </div>

      {/* Hero section */}
      <section className="landing__hero" id="hero">
        <div className="landing__logo">
          <span className="landing__logo-text">Face</span>
          <span className="landing__logo-accent">2</span>
          <span className="landing__logo-text">Fit</span>
        </div>

        <h1 className="landing__tagline">
          <span className="landing__tagline-line delay-1">Your face.</span>
          <span className="landing__tagline-line delay-2">Your palette.</span>
          <span className="landing__tagline-line delay-3">Your fit.</span>
        </h1>

        <p className="landing__subtitle delay-4">
          AI-powered skin tone analysis meets curated outfit recommendations.
          <br />
          Discover colors that make you glow.
        </p>

        <button
          id="cta-analyze"
          className="btn btn--primary btn--large landing__cta delay-5"
          onClick={() => navigate('/upload')}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
            <circle cx="12" cy="13" r="4" />
          </svg>
          Analyze My Skin Tone
        </button>
      </section>

      {/* Feature pills */}
      <section className="landing__features" id="features">
        <div className="landing__features-inner">
          <div className="pill pill--feature delay-6">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4M12 8h.01" />
            </svg>
            AI Color Analysis
          </div>
          <div className="pill pill--feature delay-7">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
            Curated Outfits
          </div>
          <div className="pill pill--feature delay-8">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            Shop Instantly
          </div>
        </div>
      </section>

      <style>{`
        .landing {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          position: relative;
          overflow: hidden;
        }

        /* Animated gradient orbs */
        .landing__bg {
          position: fixed;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .landing__orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          opacity: 0.15;
          animation: float 8s ease-in-out infinite;
        }

        .landing__orb--1 {
          width: 500px;
          height: 500px;
          background: var(--accent);
          top: -10%;
          right: -10%;
          animation-delay: 0s;
        }

        .landing__orb--2 {
          width: 400px;
          height: 400px;
          background: #6A0572;
          bottom: -10%;
          left: -5%;
          animation-delay: 2s;
        }

        .landing__orb--3 {
          width: 300px;
          height: 300px;
          background: var(--accent-light);
          top: 40%;
          left: 30%;
          animation-delay: 4s;
          opacity: 0.08;
        }

        /* Hero */
        .landing__hero {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: var(--space-8) var(--space-5);
          position: relative;
          z-index: 1;
          min-height: 85vh;
        }

        .landing__logo {
          font-size: var(--font-size-lg);
          font-weight: 900;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-bottom: var(--space-8);
          animation: fadeInDown 600ms ease forwards;
        }

        .landing__logo-accent {
          color: var(--accent);
          margin: 0 2px;
        }

        .landing__tagline {
          display: flex;
          flex-direction: column;
          gap: var(--space-1);
          font-size: clamp(var(--font-size-3xl), 8vw, var(--font-size-hero));
          font-weight: 900;
          letter-spacing: -0.03em;
          line-height: 1.05;
          margin-bottom: var(--space-5);
        }

        .landing__tagline-line {
          opacity: 0;
          animation: fadeInUp 700ms ease forwards;
        }

        .landing__tagline-line:nth-child(2) {
          background: linear-gradient(135deg, var(--accent-light), var(--accent));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .landing__subtitle {
          font-size: var(--font-size-md);
          color: var(--text-secondary);
          line-height: 1.7;
          max-width: 480px;
          margin-bottom: var(--space-8);
          opacity: 0;
          animation: fadeInUp 700ms ease forwards;
          animation-delay: 400ms;
        }

        .landing__cta {
          opacity: 0;
          animation: fadeInUp 700ms ease forwards;
          font-size: var(--font-size-md);
          padding: var(--space-4) var(--space-8);
        }

        /* Features */
        .landing__features {
          padding: var(--space-8) var(--space-5) var(--space-10);
          position: relative;
          z-index: 1;
        }

        .landing__features-inner {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: var(--space-3);
          max-width: var(--max-width-narrow);
          margin: 0 auto;
        }

        .landing__features .pill--feature {
          opacity: 0;
          animation: fadeInUp 600ms ease forwards;
        }

        /* Responsive */
        @media (max-width: 640px) {
          .landing__subtitle br {
            display: none;
          }

          .landing__cta {
            width: 100%;
            max-width: 320px;
          }
        }
      `}</style>
    </div>
  );
}
