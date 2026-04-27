import { useState, useRef, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAnalysis } from '../context/AnalysisContext';
import { mockAnalysisResult } from '../data/mockAnalysis';

export default function Upload() {
  const navigate = useNavigate();
  const { setPhotoUrl, setAnalysisResult, setIsAnalyzing } = useAnalysis();
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [visible, setVisible] = useState(false);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
  }, []);

  const [uploadFile, setUploadFile] = useState(null);

  const handleFile = useCallback((file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    setPhotoUrl(url);
    setUploadFile(file);
  }, [setPhotoUrl]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer?.files?.[0];
    handleFile(file);
  }, [handleFile]);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDragOver(false);
  }, []);

  const handleAnalyze = async () => {
    if (!uploadFile) return;

    setLoading(true);
    setIsAnalyzing(true);

    try {
      // 1. Upload to Cloudinary
      const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
      const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

      if (!cloudName || !uploadPreset) {
        throw new Error('Cloudinary configuration is missing. Please check your .env.local file.');
      }

      const formData = new FormData();
      formData.append('file', uploadFile);
      formData.append('upload_preset', uploadPreset);

      const cloudinaryRes = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!cloudinaryRes.ok) {
        throw new Error('Failed to upload image securely');
      }

      const cloudinaryData = await cloudinaryRes.json();
      const secureUrl = cloudinaryData.secure_url;

      // 2. Send image URL to our Vercel Serverless Function (which calls Gemini safely)
      const analyzeRes = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ imageUrl: secureUrl }),
      });

      if (!analyzeRes.ok) {
        const errData = await analyzeRes.json();
        throw new Error(errData.error || 'Failed to analyze image');
      }

      const analysisData = await analyzeRes.json();

      // 3. Save result to context and navigate
      setAnalysisResult(analysisData);
      setIsAnalyzing(false);
      setLoading(false);
      navigate('/result');

    } catch (error) {
      console.error(error);
      alert(error.message);
      setLoading(false);
      setIsAnalyzing(false);
    }
  };

  const clearPreview = () => {
    setPreview(null);
    setPhotoUrl(null);
  };

  return (
    <div className="upload-page page-enter" style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.5s ease' }}>
      <div className="upload-page__container container container--narrow">
        {/* Back to landing */}
        <a href="/" className="back-link" onClick={(e) => { e.preventDefault(); navigate('/'); }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
          </svg>
          Back
        </a>

        <div className="upload-page__content">
          <div className="section-header">
            <p className="section-header__label">Step 1</p>
            <h1 className="section-header__title">Upload Your Photo</h1>
          </div>

          {!preview && !loading && (
            <div
              id="upload-zone"
              className={`upload-zone ${dragOver ? 'upload-zone--dragover' : ''}`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
            >
              <svg className="upload-zone__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                <circle cx="12" cy="13" r="4" />
              </svg>
              <p className="upload-zone__text">Drag & drop your photo here</p>
              <p className="upload-zone__hint">Face forward, good lighting</p>

              <div className="upload-zone__buttons">
                <button
                  id="btn-take-photo"
                  className="btn btn--primary"
                  onClick={(e) => {
                    e.stopPropagation();
                    cameraInputRef.current?.click();
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                    <circle cx="12" cy="13" r="4" />
                  </svg>
                  Take Photo
                </button>
                <button
                  id="btn-upload-photo"
                  className="btn btn--outline"
                  onClick={(e) => {
                    e.stopPropagation();
                    fileInputRef.current?.click();
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  Upload Photo
                </button>
              </div>
            </div>
          )}

          {preview && !loading && (
            <div className="upload-page__preview">
              <div className="image-preview">
                <img src={preview} alt="Your uploaded photo" />
                <button className="image-preview__remove" onClick={clearPreview} title="Remove photo">×</button>
              </div>
              <button
                id="btn-analyze"
                className="btn btn--primary btn--large upload-page__analyze-btn"
                onClick={handleAnalyze}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 16v-4M12 8h.01" />
                </svg>
                Analyze My Palette
              </button>
            </div>
          )}

          {loading && (
            <div className="upload-page__loading">
              <div className="spinner">
                <div className="spinner__ring" />
                <p className="spinner__text">Analyzing your palette…</p>
                <div className="spinner__dots">
                  <div className="spinner__dot" />
                  <div className="spinner__dot" />
                  <div className="spinner__dot" />
                </div>
              </div>
              <div className="upload-page__loading-steps">
                <LoadingStep text="Detecting skin tone" delay={0} />
                <LoadingStep text="Mapping color profile" delay={1000} />
                <LoadingStep text="Generating your palette" delay={2000} />
              </div>
            </div>
          )}

          {/* Hidden file inputs */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="user"
            style={{ display: 'none' }}
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
        </div>
      </div>

      <style>{`
        .upload-page {
          min-height: 100vh;
          padding: var(--space-6) 0;
          display: flex;
          flex-direction: column;
        }

        .upload-page__content {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: var(--space-8) 0;
        }

        .upload-page__preview {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-6);
          animation: scaleIn 400ms ease forwards;
        }

        .upload-page__analyze-btn {
          width: 100%;
          max-width: 320px;
        }

        .upload-page__loading {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-8);
          animation: fadeIn 400ms ease forwards;
        }

        .upload-page__loading-steps {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
          width: 100%;
          max-width: 280px;
        }

        .loading-step {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          font-size: var(--font-size-sm);
          color: var(--text-muted);
          opacity: 0;
          animation: fadeInUp 500ms ease forwards;
          transition: color 0.3s ease;
        }

        .loading-step--active {
          color: var(--accent-light);
        }

        .loading-step__icon {
          width: 20px;
          height: 20px;
          border-radius: var(--radius-full);
          border: 2px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.3s ease;
        }

        .loading-step--active .loading-step__icon {
          border-color: var(--accent);
          background: var(--accent);
        }

        .loading-step__check {
          font-size: 10px;
          color: white;
        }
      `}</style>
    </div>
  );
}

function LoadingStep({ text, delay }) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setActive(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`loading-step ${active ? 'loading-step--active' : ''}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="loading-step__icon">
        {active && <span className="loading-step__check">✓</span>}
      </div>
      <span>{text}</span>
    </div>
  );
}
