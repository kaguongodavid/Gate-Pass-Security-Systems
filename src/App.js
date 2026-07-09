import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Visitors from './pages/Visitors';
import Staff from './pages/Staff';
import Vehicles from './pages/Vehicles';
import GateCheckIn from './pages/GateCheckIn';

function App() {
  return (
    <Router>
      <Routes>
        {/* Gate Check-In - full screen, no sidebar */}
        <Route path="/" element={<GateCheckIn />} />
        
        {/* Admin pages - with sidebar */}
        <Route path="/admin/*" element={
          <div className="flex h-screen bg-gray-100">
            <Sidebar />
            <div className="flex-1 overflow-auto">
              <Routes>
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="visitors" element={<Visitors />} />
                <Route path="staff" element={<Staff />} />
                <Route path="vehicles" element={<Vehicles />} />
              </Routes>
            </div>
          </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;