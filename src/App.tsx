import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Competitors from './pages/Competitors';
import Trends from './pages/Trends';
import Usage from './pages/Usage';
import Ideas from './pages/Ideas';
import Plan from './pages/Plan';
import Landing from './pages/Landing';
import Audience from './pages/Audience';
import Launch from './pages/Launch';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/competitors" element={<Competitors />} />
          <Route path="/audience" element={<Audience />} />
          <Route path="/trends" element={<Trends />} />
          <Route path="/usage" element={<Usage />} />
          <Route path="/ideas" element={<Ideas />} />
          <Route path="/landing" element={<Landing />} />
          <Route path="/plan" element={<Plan />} />
          <Route path="/launch" element={<Launch />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
