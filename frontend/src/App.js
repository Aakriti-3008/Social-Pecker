import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import ScriptGenerator from './pages/ScriptGenerator';
import CaptionGenerator from './pages/CaptionGenerator';
import Trending from './pages/Trending';
import ContentCalendar from './pages/ContentCalendar';
import Competitor from './pages/Competitor';
import '@/App.css';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/script-generator" element={<ScriptGenerator />} />
          <Route path="/caption-generator" element={<CaptionGenerator />} />
          <Route path="/trending" element={<Trending />} />
          <Route path="/calendar" element={<ContentCalendar />} />
          <Route path="/competitor" element={<Competitor />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
