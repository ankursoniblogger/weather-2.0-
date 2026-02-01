import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import DetailedView from './pages/DetailedView';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="details/:city" element={<DetailedView />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
