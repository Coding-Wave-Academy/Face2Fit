import { useParams, useNavigate } from 'react-router-dom';
import mockOutfits from '../data/mockOutfits';
import { useState, useEffect } from 'react';

export default function OutfitDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);
  const [visible, setVisible] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const outfit = mockOutfits.find((o) => o.id === Number(id));

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
    window.scrollTo(0, 0);
  }, []);

  if (!outfit) {
    return (
      <div className="detail-page page-enter container" style={{ padding: 'var(--space-10) 0', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-muted)' }}>Outfit not found.</p>
        <button className="btn btn--outline" onClick={() => navigate('/outfits')} style={{ marginTop: 'var(--space-4)' }}>
          Back to Outfits
        </button>
      </div>
    );
  }

  const totalCost = outfit.pieces.reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="detail-page page-enter" style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.5s ease' }}>
      <div className="container container--narrow">
        {/* Back link */}
        <a href="/result" className="back-link" onClick={(e) => { e.preventDefault(); navigate('/result'); }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
          </svg>
          Back to Results
        </a>

        {/* Hero image */}
        <div className="detail-page__hero">
          {!imageLoaded && (
            <div className="detail-page__hero-skeleton" />
          )}
          <img
            src={outfit.imageUrl}
            alt={outfit.name}
            className="detail-page__hero-img"
            onLoad={() => setImageLoaded(true)}
            style={{ opacity: imageLoaded ? 1 : 0 }}
          />
          <div className="detail-page__hero-overlay">
            <span className="badge badge--season">{outfit.season}</span>
          </div>
        </div>

        {/* Outfit header */}
        <div className="detail-page__info">
          <div className="detail-page__info-top">
            <div>
              <h1 className="detail-page__title">{outfit.name}</h1>
              <div className="detail-page__meta">
                <span className="badge badge--surface">{outfit.category}</span>
                <span className="badge badge--surface">{outfit.gender}</span>
              </div>
            </div>
            <button
              id="btn-save-outfit"
              className={`save-btn ${saved ? 'save-btn--saved' : ''}`}
              onClick={() => setSaved(!saved)}
            >
              <span className="save-btn__heart">{saved ? '♥' : '♡'}</span>
              {saved ? 'Saved' : 'Save'}
            </button>
          </div>

          {/* Total cost */}
          <div className="detail-page__total">
            <span className="detail-page__total-label">Estimated Total</span>
            <span className="detail-page__total-price">${totalCost.toFixed(2)}</span>
          </div>
        </div>

        {/* Pieces breakdown */}
        <div className="detail-page__pieces">
          <h2 className="detail-page__pieces-title">Outfit Breakdown</h2>
          <div className="detail-page__pieces-list">
            {outfit.pieces.map((piece, index) => (
              <div
                key={index}
                className="piece-row"
                style={{
                  animation: 'fadeInUp 400ms ease forwards',
                  animationDelay: `${index * 100}ms`,
                  opacity: 0,
                }}
              >
                <img
                  className="piece-row__thumb"
                  src={piece.imageUrl}
                  alt={piece.name}
                  loading="lazy"
                />
                <div className="piece-row__info">
                  <p className="piece-row__name">{piece.name}</p>
                  <p className="piece-row__retailer">{piece.retailer}</p>
                </div>
                <span className="piece-row__price">${piece.price.toFixed(2)}</span>
                <a
                  href={piece.link}
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  className="btn btn--shop"
                  onClick={(e) => e.stopPropagation()}
                >
                  Shop Now
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Affiliate disclosure */}
        <p className="affiliate-disclosure">
          We may earn a small commission from purchases made through these links at no extra cost to you.
        </p>
      </div>

      <style>{`
        .detail-page {
          min-height: 100vh;
          padding: var(--space-6) 0 var(--space-6);
        }

        .detail-page__hero {
          position: relative;
          border-radius: var(--radius-xl);
          overflow: hidden;
          margin-top: var(--space-4);
          aspect-ratio: 16/10;
          background: var(--bg-surface);
        }

        .detail-page__hero-skeleton {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, var(--bg-surface) 25%, var(--bg-surface-elevated) 50%, var(--bg-surface) 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
        }

        .detail-page__hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: opacity 0.4s ease;
        }

        .detail-page__hero-overlay {
          position: absolute;
          bottom: var(--space-4);
          left: var(--space-4);
        }

        .detail-page__info {
          margin-top: var(--space-6);
        }

        .detail-page__info-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: var(--space-4);
        }

        .detail-page__title {
          font-size: var(--font-size-xl);
          font-weight: 700;
          letter-spacing: -0.01em;
          margin-bottom: var(--space-2);
        }

        .detail-page__meta {
          display: flex;
          gap: var(--space-2);
        }

        .detail-page__total {
          display: flex;
          align-items: baseline;
          gap: var(--space-3);
          margin-top: var(--space-5);
          padding: var(--space-4) var(--space-5);
          background: var(--bg-surface);
          border: 1px solid var(--border-accent);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-glow);
        }

        .detail-page__total-label {
          font-size: var(--font-size-sm);
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-weight: 600;
        }

        .detail-page__total-price {
          font-size: var(--font-size-2xl);
          font-weight: 900;
          color: var(--accent-light);
        }

        .detail-page__pieces {
          margin-top: var(--space-8);
        }

        .detail-page__pieces-title {
          font-size: var(--font-size-lg);
          font-weight: 700;
          margin-bottom: var(--space-4);
          letter-spacing: -0.01em;
        }

        .detail-page__pieces-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        @media (max-width: 640px) {
          .detail-page__info-top {
            flex-direction: column;
          }

          .piece-row {
            flex-wrap: wrap;
            gap: var(--space-3);
          }

          .piece-row__price {
            margin-right: 0;
          }

          .btn--shop {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
}
