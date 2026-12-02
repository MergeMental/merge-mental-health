import { Routes, Route, useLocation } from 'react-router';
import { useEffect, useState } from 'react';
import Home from './pages/Home';
import ApproachPage from './pages/ApproachPage';
import SpecialtiesPage from './pages/SpecialtiesPage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import FAQPage from './pages/FAQPage';

function AnimatedRoutes() {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState('idle');

  useEffect(() => {
    if (location.pathname !== displayLocation.pathname) {
      setTransitionStage('exiting');
      const timer = setTimeout(() => {
        setDisplayLocation(location);
        setTransitionStage('entering');
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [location]);

  useEffect(() => {
    if (transitionStage === 'entering') {
      const timer = setTimeout(() => {
        setTransitionStage('idle');
      }, 400);
      return () => clearTimeout(timer);
    }
  }, [transitionStage]);

  const getSlideClass = () => {
    if (transitionStage === 'exiting') return 'page-slide-out';
    if (transitionStage === 'entering') return 'page-slide-in';
    return '';
  };

  return (
    <div className="page-slide-wrapper">
      <div className={`page-slide-content ${getSlideClass()}`}>
        <Routes location={displayLocation}>
          <Route path="/" element={<Home />} />
          <Route path="/approach" element={<ApproachPage />} />
          <Route path="/specialties" element={<SpecialtiesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/faq" element={<FAQPage />} />
        </Routes>
      </div>
    </div>
  );
}

export default function App() {
  return <AnimatedRoutes />;
}
