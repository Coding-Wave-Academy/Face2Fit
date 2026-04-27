import { useNavigate } from 'react-router-dom';
import { useAnalysis } from '../context/AnalysisContext';
import { mockAnalysisResult } from '../data/mockAnalysis';
import mockOutfits from '../data/mockOutfits';
import { useState, useEffect, useRef, useCallback } from 'react';

const CATEGORIES = ['All', 'Casual', 'Formal', 'Streetwear', 'Smart Casual'];
const ITEMS_PER_LOAD = 6;

export default function OutfitGallery() {
  const navigate = useNavigate();
  const { analysisResult } = useAnalysis();
  const data = analysisResult || mockAnalysisResult;

  const [activeFilter, setActiveFilter] = useState('All');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_LOAD);
  const [visible, setVisible] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const sentinelRef = useRef(null);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
  }, []);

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

  return (
    <div className="gallery-page page-enter" style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.5s ease' }}>
      <div className="container">
        {/* Back link */}
        <a href="/result" className="back-link" onClick={(e) => { e.preventDefault(); navigate('/result'); }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
          </svg>
          Back to Color Card
        </a>

        {/* Season header */}
        <div className="gallery-page__header">
          <div className="section-header" style={{ marginBottom: 'var(--space-4)' }}>
            <p className="section-header__label">Curated For You</p>
            <h1 className="section-header__title">Outfits for {data.season}</h1>
          </div>
          <p className="gallery-page__subtitle">
            Every outfit below is hand-picked to complement your {data.season} color profile. Under $200 per look.
          </p>
        </div>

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
          <div className="gallery-page__empty">
            <p>No outfits found for this category yet.</p>
          </div>
        )}

        {/* Infinite scroll sentinel */}
        {hasMore && (
          <div ref={sentinelRef} className="gallery-page__sentinel">
            {loadingMore && (
              <div className="spinner" style={{ padding: 'var(--space-6) 0' }}>
                <div className="spinner__ring" />
                <p className="spinner__text">Loading more outfits…</p>
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`
        .gallery-page {
          min-height: 100vh;
          padding: var(--space-6) 0 var(--space-10);
        }

        .gallery-page__header {
          margin-top: var(--space-4);
          text-align: center;
          margin-bottom: var(--space-6);
        }

        .gallery-page__subtitle {
          font-size: var(--font-size-sm);
          color: var(--text-secondary);
          max-width: 500px;
          margin: 0 auto;
        }

        .gallery-page__empty {
          text-align: center;
          padding: var(--space-10) 0;
          color: var(--text-muted);
        }

        .gallery-page__sentinel {
          display: flex;
          justify-content: center;
          min-height: 80px;
        }

        .filter-bar {
          margin-bottom: var(--space-6);
          justify-content: center;
        }

        @media (max-width: 640px) {
          .filter-bar {
            justify-content: flex-start;
          }
        }
      `}</style>
    </div>
  );
}
