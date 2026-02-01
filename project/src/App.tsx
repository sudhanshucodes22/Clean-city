import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { ReportProblem } from './pages/ReportProblem';
import { CivicSense } from './pages/CivicSense';
import { Contributors } from './pages/Contributors';
import { Donate } from './pages/Donate';
import { Community } from './pages/Community';
import { Achievements } from './pages/Achievements';
import { Gallery } from './pages/Gallery';
import { Auth } from './pages/Auth';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/report" element={<ReportProblem />} />
            <Route path="/civic-sense" element={<CivicSense />} />
            <Route path="/contributors" element={<Contributors />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/community" element={<Community />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/auth" element={<Auth />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
