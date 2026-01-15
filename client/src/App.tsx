import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import TapList from './pages/TapList';
import BeerDetail from './pages/BeerDetail';
import Events from './pages/Events';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import ManageBeers from './pages/ManageBeers';
import ManageTaps from './pages/ManageTaps';
import ManageEvents from './pages/ManageEvents';
import Analytics from './pages/Analytics';
import ComponentDemo from './pages/ComponentDemo';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* Public routes */}
        <Route index element={<Home />} />
        <Route path="taps" element={<TapList />} />
        <Route path="beer/:id" element={<BeerDetail />} />
        <Route path="events" element={<Events />} />
        <Route path="admin/login" element={<AdminLogin />} />
        
        {/* Component demo (dev only) */}
        <Route path="components" element={<ComponentDemo />} />
        
        {/* Protected admin routes */}
        <Route path="admin" element={<ProtectedRoute />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="beers" element={<ManageBeers />} />
          <Route path="taps" element={<ManageTaps />} />
          <Route path="events" element={<ManageEvents />} />
          <Route path="analytics" element={<Analytics />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
