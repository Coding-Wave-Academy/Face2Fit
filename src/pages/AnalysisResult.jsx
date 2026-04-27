import { useNavigate } from 'react-router-dom';
import { useAnalysis } from '../context/AnalysisContext';
import { mockAnalysisResult } from '../data/mockAnalysis';
import mockOutfits from '../data/mockOutfits';
import { useEffect, useState, useRef, useCallback } from 'react';

const CATEGORIES = ['All', 'Casual', 'Formal', 'Streetwear', 'Smart Casual'];
const ITEMS_PER_LOAD = 6;

export default function AnalysisResult() {
  const navigate = useNavigate();
  const { photoUrl, analysisResult } = useAnalysis();
  const [visible, setVisible] = useState(false);
  const [swatchesRevealed, setSwatchesRevealed] = useState(false);

  // Outfit gallery state
  const [activeFilter, setActiveFilter] = useState('All');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_LOAD);
  const [loadingMore, setLoadingMore] = useState(false);
  const outfitsSectionRef = useRef(null);
  const sentinelRef = useRef(null);

  // Use mock data if no real analysis yet
  const data = analysisResult || mockAnalysisResult;

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
    const timer = setTimeout(() => setSwatchesRevealed(true), 800);
    return () => clearTimeout(timer);
  }, []);

  // Fallback photo if user navigates directly
  const displayPhoto = photoUrl || 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&q=80';

  const qualityColors = {
    best: 'var(--best)',
    good: 'var(--good)',
    ok: 'var(--ok)',
    avoid: 'var(--avoid)',
  };

  // Filter outfits
  const filteredOutfits = activeFilter === 'All'
    ? mockOutfits
    : mockOutfits.filter((o) => o.category === activeFilter);

  const displayedOutfits = filteredOutfits.slice(0, visibleCount);
  const hasMore = visibleCount < filteredOutfits.length;

  // Infinite scroll
  const handleLoadMore = useCallback(() => {
    if (!hasMore || loadingMore) return;
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + ITEMS_PER_LOAD);
      setLoadingMore(false);
    }, 600);
  }, [hasMore, loadingMore]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) handleLoadMore();
      },
      { threshold: 0.1 }
    );
    const el = sentinelRef.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, [handleLoadMore]);

  // Reset visible count on filter change
  useEffect(() => {
    setVisibleCount(ITEMS_PER_LOAD);
  }, [activeFilter]);

  const scrollToOutfits = () => {
    outfitsSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="result-page page-enter" style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.5s ease' }}>
      <div className="container">
        {/* Back link */}
        <a href="/upload" className="back-link" onClick={(e) => { e.preventDefault(); navigate('/upload'); }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
          </svg>
          New Analysis
        </a>

        {/* Section header */}
        <div className="section-header" style={{ marginTop: 'var(--space-4)' }}>
          <p className="section-header__label">Your Color Card</p>
          <h1 className="section-header__title">Analysis Complete</h1>
        </div>

        {/* Main analysis card */}
        <div className="analysis-card">
          {/* Photo side */}
          <div className="analysis-card__photo">
            <img src={displayPhoto} alt="Your uploaded photo" />
          </div>

          {/* Results side */}
          <div className="analysis-card__results">
            {/* Season badge */}
            <div className="analysis-card__section" style={{ animation: 'fadeInUp 600ms ease forwards', animationDelay: '200ms', opacity: 0 }}>
              <span className="analysis-card__section-label">Your Season</span>
              <span className="badge badge--season">{data.season}</span>
            </div>

            {/* Description */}
            <p className="result-page__description" style={{ animation: 'fadeInUp 600ms ease forwards', animationDelay: '300ms', opacity: 0 }}>
              {data.seasonDescription}
            </p>

            {/* Best colors */}
            <div className="analysis-card__section" style={{ animation: 'fadeInUp 600ms ease forwards', animationDelay: '400ms', opacity: 0 }}>
              <span className="analysis-card__section-label">Your Power Colors</span>
              <div className="analysis-card__best-colors">
                {data.bestColors.map((color, i) => (
                  <div
                    key={i}
                    className="analysis-card__color-dot"
                    style={{
                      backgroundColor: color.hex,
                      animation: 'scaleIn 400ms ease forwards',
                      animationDelay: `${500 + i * 100}ms`,
                      opacity: 0,
                    }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Contrast level */}
            <div className="analysis-card__section" style={{ animation: 'fadeInUp 600ms ease forwards', animationDelay: '600ms', opacity: 0 }}>
              <span className="analysis-card__section-label">
                Contrast Level — {data.contrast.value}
              </span>
              <div className="meter">
                <div
                  className="meter__fill"
                  style={{
                    width: `${data.contrast.position}%`,
                    background: 'linear-gradient(90deg, var(--text-muted), var(--accent))',
                  }}
                />
                <div className="meter__marker" style={{ left: `${data.contrast.position}%` }} />
              </div>
              <div className="meter__labels">
                <span>Low</span>
                <span>High</span>
              </div>
            </div>

            {/* Undertone */}
            <div className="analysis-card__section" style={{ animation: 'fadeInUp 600ms ease forwards', animationDelay: '700ms', opacity: 0 }}>
              <span className="analysis-card__section-label">
                Undertone — {data.undertone.value}
              </span>
              <div className="meter">
                <div
                  className="meter__fill"
                  style={{
                    width: `${data.undertone.position}%`,
                    background: 'linear-gradient(90deg, #E8A87C, #8B9FBF)',
                  }}
                />
                <div className="meter__marker" style={{ left: `${data.undertone.position}%` }} />
              </div>
              <div className="meter__labels">
                <span>Warm</span>
                <span>Cool</span>
              </div>
            </div>
          </div>
        </div>

        {/* Color swatches scroll */}
        <div className="result-page__swatches-section" style={{ animation: 'fadeInUp 600ms ease forwards', animationDelay: '900ms', opacity: 0 }}>
          <p className="section-header__label" style={{ textAlign: 'center', marginBottom: 'var(--space-4)' }}>
            Your Color Palette
          </p>
          <div className="swatches-scroll">
            {data.swatches.map((swatch, i) => (
              <div
                key={i}
                className="swatch"
                style={{
                  opacity: swatchesRevealed ? 1 : 0,
                  transform: swatchesRevealed ? 'translateY(0)' : 'translateY(12px)',
                  transition: `all 400ms ease ${i * 80}ms`,
                }}
              >
                <div
                  className={`swatch__dot swatch__dot--${swatch.quality}`}
                  style={{ backgroundColor: swatch.hex }}
                  title={`${swatch.name} — ${swatch.quality.toUpperCase()}`}
                />
                <span className="swatch__label" style={{ color: qualityColors[swatch.quality] }}>
                  {swatch.quality}
                </span>
                <span className="swatch__name">{swatch.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll-to-outfits CTA */}
        <div className="result-page__cta" style={{ animation: 'fadeInUp 600ms ease forwards', animationDelay: '1100ms', opacity: 0 }}>
          <button
            id="btn-see-outfits"
            className="btn btn--primary btn--large"
            onClick={scrollToOutfits}
          >
            See My Outfits
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" /><polyline points="19 12 12 19 5 12" />
            </svg>
          </button>
        </div>

        {/* ═══════════════════════════════════════
            OUTFIT GALLERY — inline below color card
            ═══════════════════════════════════════ */}
        <div className="result-page__divider" />

        <section ref={outfitsSectionRef} className="result-page__outfits" id="outfits-section">
          {/* Section header */}
          <div className="section-header">
            <p className="section-header__label">Curated For You</p>
            <h2 className="section-header__title">Outfits for {data.season}</h2>
          </div>
          <p className="result-page__outfits-subtitle">
            Every outfit below complements your {data.season} color profile. Under $200 per look.
          </p>

          {/* Filter bar */}
          <div className="filter-bar" id="filter-bar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                id={`filter-${cat.toLowerCase().replace(' ', '-')}`}
                className={`pill ${activeFilter === cat ? 'pill--active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Outfit grid */}
          <div className="outfit-grid" id="outfit-grid">
            {displayedOutfits.map((outfit, index) => (
              <div
                key={outfit.id}
                className="outfit-card"
                onClick={() => navigate(`/outfit/${outfit.id}`)}
                style={{
                  animation: 'fadeInUp 500ms ease forwards',
                  animationDelay: `${(index % ITEMS_PER_LOAD) * 80}ms`,
                  opacity: 0,
                }}
              >
                <div className="outfit-card__image-wrap">
                  <img
                    className="outfit-card__image"
                    src={outfit.imageUrl}
                    alt={outfit.name}
                    loading="lazy"
                  />
                  <div className="outfit-card__overlay">
                    <span className="outfit-card__overlay-text">View Outfit</span>
                  </div>
                </div>
                <div className="outfit-card__body">
                  <span className="outfit-card__title">{outfit.name}</span>
                  <div className="outfit-card__meta">
                    <span className="badge badge--surface">{outfit.category}</span>
                    <span className="badge badge--price">{outfit.priceRange}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty state */}
          {displayedOutfits.length === 0 && (
            <div className="result-page__empty">
              <p>No outfits found for this category yet.</p>
            </div>
          )}

          {/* Infinite scroll sentinel */}
          {hasMore && (
            <div ref={sentinelRef} className="result-page__sentinel">
              {loadingMore && (
                <div className="spinner" style={{ padding: 'var(--space-6) 0' }}>
                  <div className="spinner__ring" />
                  <p className="spinner__text">Loading more outfits…</p>
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      <style>{`
        .result-page {
          min-height: 100vh;
          padding: var(--space-6) 0 var(--space-10);
        }

        .result-page__description {
          font-size: var(--font-size-sm);
          color: var(--text-secondary);
          line-height: 1.7;
        }

        .result-page__swatches-section {
          margin-top: var(--space-8);
          padding: var(--space-5);
          background: var(--bg-surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-xl);
        }

        .result-page__cta {
          display: flex;
          justify-content: center;
          margin-top: var(--space-8);
        }

        .result-page__cta .btn {
          min-width: 260px;
        }

        /* Divider between color card and outfits */
        .result-page__divider {
          margin: var(--space-10) 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--border-accent), transparent);
        }

        /* Outfits section */
        .result-page__outfits {
          scroll-margin-top: var(--space-6);
        }

        .result-page__outfits-subtitle {
          font-size: var(--font-size-sm);
          color: var(--text-secondary);
          text-align: center;
          max-width: 500px;
          margin: -var(--space-6) auto var(--space-6);
        }

        .result-page__outfits .filter-bar {
          margin-bottom: var(--space-6);
          justify-content: center;
        }

        .result-page__empty {
          text-align: center;
          padding: var(--space-10) 0;
          color: var(--text-muted);
        }

        .result-page__sentinel {
          display: flex;
          justify-content: center;
          min-height: 80px;
        }

        @media (max-width: 640px) {
          .result-page__cta .btn {
            width: 100%;
          }

          .result-page__outfits .filter-bar {
            justify-content: flex-start;
          }
        }
      `}</style>
    </div>
  );
}
