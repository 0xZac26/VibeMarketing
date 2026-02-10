import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Competitors from './pages/Competitors';
import Trends from './pages/Trends';
import Usage from './pages/Usage';
import Ideas from './pages/Ideas';
import Plan from './pages/Plan';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/competitors" element={<Competitors />} />
          <Route path="/trends" element={<Trends />} />
          <Route path="/usage" element={<Usage />} />
          <Route path="/ideas" element={<Ideas />} />
          <Route path="/plan" element={<Plan />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
