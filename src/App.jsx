import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingContact from './components/layout/FloatingContact';
import Loading from './components/layout/Loading';
import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Gallery from './pages/Gallery';
import Ujjain from './pages/Ujjain';
import Legal from './pages/Legal';
import NotFound from './pages/NotFound';

export default function App() {
  const location = useLocation();

  useEffect(() => {
    window.gtag?.('event', 'page_view', { page_path: location.pathname });
  }, [location.pathname]);

  return (
    <>
      <Loading />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pujas" element={<Services />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/importance-of-ujjain" element={<Ujjain />} />
        <Route path="/privacy-policy" element={<Legal page="privacy-policy" />} />
        <Route path="/terms" element={<Legal page="terms" />} />
        <Route path="/disclaimer" element={<Legal page="disclaimer" />} />
        <Route path="/:slug" element={<ServiceDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <FloatingContact />
    </>
  );
}
