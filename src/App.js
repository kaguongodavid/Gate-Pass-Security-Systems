import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Visitors from './pages/Visitors';
import Staff from './pages/Staff';
import Vehicles from './pages/Vehicles';
import GateCheckIn from './pages/GateCheckIn';
import AdminLogin from './pages/AdminLogin';

function AdminLayout() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem('gatepass_admin') === 'true'
  );

  if (!isAuthenticated) {
    return <AdminLogin onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar onLogout={() => {
        localStorage.removeItem('gatepass_admin');
        setIsAuthenticated(false);
      }} />
      <div className="flex-1 overflow-auto">
        <Routes>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="visitors" element={<Visitors />} />
          <Route path="staff" element={<Staff />} />
          <Route path="vehicles" element={<Vehicles />} />
          <Route path="*" element={<Navigate to="dashboard" />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<GateCheckIn />} />
        <Route path="/admin/*" element={<AdminLayout />} />
      </Routes>
    </Router>
  );
}

export default App;