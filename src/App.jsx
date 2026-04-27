import { Routes, Route, useLocation } from 'react-router-dom';
import Landing from './pages/Landing';
import Upload from './pages/Upload';
import AnalysisResult from './pages/AnalysisResult';
import OutfitGallery from './pages/OutfitGallery';
import OutfitDetail from './pages/OutfitDetail';
import MeshGradient from './components/MeshGradient';
import Spotlight from './components/Spotlight';
import Particles from './components/Particles';

export default function App() {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <div className="app" key={location.pathname}>
      {/* Global animated background layers */}
      <MeshGradient intensity={isLanding ? 'normal' : 'subtle'} />
      <Particles count={isLanding ? 40 : 20} />
      <Spotlight />

      {/* Page content */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <Routes location={location}>
          <Route path="/" element={<Landing />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/result" element={<AnalysisResult />} />
          <Route path="/outfits" element={<OutfitGallery />} />
          <Route path="/outfit/:id" element={<OutfitDetail />} />
        </Routes>
      </div>
    </div>
  );
}
