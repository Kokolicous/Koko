import { useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { LoadingScreen } from './sections/LoadingScreen';
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import CaseStudyDetail from './pages/CaseStudyDetail';

export default function App() {
  const [loading, setLoading] = useState(true);

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <BrowserRouter>
      {loading && <LoadingScreen onComplete={handleLoadingComplete} />}
      {!loading && (
        <>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work/:slug" element={<ProjectDetail />} />
            <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />
          </Routes>
          <Footer />
        </>
      )}
    </BrowserRouter>
  );
}
