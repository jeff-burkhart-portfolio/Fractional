import { BrowserRouter as Router, Navigate, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Recommendations from './pages/Recommendations';
import EngineeringPhilosophy from './pages/EngineeringPhilosophy';
import CaseStudies from './pages/CaseStudies';
import Fractional from './pages/Fractional';
import Jeff from './pages/Jeff';
import Resume from './pages/Resume';
import NotFound from './pages/NotFound';
import ScrollToHash from './components/ScrollToHash';

export default function App() {
  return (
    <Router>
      <ScrollToHash />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/how-i-lead" element={<EngineeringPhilosophy />} />
          <Route path="/philosophy" element={<Navigate to="/how-i-lead" replace />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/about" element={<Jeff />} />
          <Route path="/jeff" element={<Navigate to="/about" replace />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/fractional" element={<Fractional />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
  );
}
