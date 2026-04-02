import { Routes, Route } from 'react-router-dom';
import Applayout from './appLayouts/applayout';
import Home from './pages/Home';
import PostProperty from './pages/PostProperty';
import Login from './pages/Login';
import Register from './pages/Register';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import PropertyDetail from './pages/PropertyDetail';
import Profile from './pages/Profile';
import Listings from './pages/Listings';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Routes>
      {/* Auth pages — standalone, no Navbar */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Dashboard — standalone, no Navbar */}
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <UserDashboard />
        </ProtectedRoute>
      } />
      <Route path="/admin" element={
        <ProtectedRoute requiredRole="admin">
          <AdminDashboard />
        </ProtectedRoute>
      } />

      {/* Main app with Navbar */}
      <Route path="/" element={<Applayout />}>
        <Route index element={<Home />} />
        <Route path="post-property" element={<PostProperty />} />
        <Route path="property/:id" element={<PropertyDetail />} />
        <Route path="listings" element={<Listings />} />
        <Route path="profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;


