import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Tech from './pages/Tech';
import Projects from './pages/Projects';

function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="tech" element={<Tech />} />
          <Route path="projects" element={<Projects />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default App;
