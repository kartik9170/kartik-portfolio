import { useCallback, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  const handleLoaded = useCallback(() => {
    setLoaded(true);
  }, []);

  const isHomeRoute =
    typeof window !== 'undefined' && window.location.pathname === '/';

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        {isHomeRoute && !loaded && <Preloader onComplete={handleLoaded} />}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

