import { useCallback, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SITE_CONFIG } from './config/site';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const handleResumeClick = useCallback(async () => {
    try {
      const response = await fetch(SITE_CONFIG.resumePath, {
        method: 'HEAD',
        cache: 'no-store',
      });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.includes('pdf')) {
        const link = document.createElement('a');
        link.href = SITE_CONFIG.resumePath;
        link.download = SITE_CONFIG.resumeFilename;
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }
    } catch {
      // File unavailable; show graceful in-page dialog instead of a broken 404 download.
    }
    setResumeModalOpen(true);
  }, []);

  return (
    <BrowserRouter>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={<HomePage onResumeClick={handleResumeClick} />}
        />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </BrowserRouter>
  );
}
