import React, { useState, useEffect } from 'react';
import { Users, UserCheck, Car, Clock } from 'lucide-react';
import { getAllVisitors, getAllStaff, getAllVehicles } from '../utils/api';

function Dashboard() {
  const [visitors, setVisitors] = useState([]);
  const [staff, setStaff] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getAllVisitors(),
      getAllStaff(),
      getAllVehicles()
    ]).then(([v, s, ve]) => {
      setVisitors(v);
      setStaff(s);
      setVehicles(ve);
      setLoading(false);
    });
  }, []);

  const visitorsInside = visitors.filter(v => v.status === 'Inside').length;
  const staffPresent = staff.filter(s => s.status === 'Present').length;
  const vehiclesParked = vehicles.filter(v => v.status === 'Parked').length;
  const pendingCheckouts = visitors.filter(v => v.status === 'Inside').length;

  const stats = [
    { label: 'Visitors Today', value: visitorsInside, icon: Users, color: 'bg-blue-500' },
    { label: 'Staff Present', value: staffPresent, icon: UserCheck, color: 'bg-green-500' },
    { label: 'Vehicles Inside', value: vehiclesParked, icon: Car, color: 'bg-yellow-500' },
    { label: 'Pending Checkouts', value: pendingCheckouts, icon: Clock, color: 'bg-red-500' },
  ];

  const recentVisitors = visitors.slice(0, 5);

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center h-full">
        <p className="text-gray-500">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
        <p className="text-gray-500">Welcome back. Here's what's happening today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl shadow-sm p-6 flex items-center gap-4">
              <div className={`${stat.color} p-3 rounded-lg`}>
                <Icon className="text-white" size={24} />
              </div>
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Visitors Table */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Visitors</h3>
        {recentVisitors.length === 0 ? (
          <p className="text-center text-gray-400 py-8">No visitors yet</p>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b">
                <th className="pb-3">Name</th>
                <th className="pb-3">ID Number</th>
                <th className="pb-3">Visiting</th>
                <th className="pb-3">Time In</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentVisitors.map((visitor) => (
                <tr key={visitor.id} className="border-b last:border-0">
                  <td className="py-3 font-medium text-gray-800">{visitor.name}</td>
                  <td className="py-3 text-gray-600">{visitor.national_id}</td>
                  <td className="py-3 text-gray-600">{visitor.visiting}</td>
                  <td className="py-3 text-gray-600">{new Date(visitor.time_in).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                  <td className="py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      visitor.status === 'Inside'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-600'
                    }`}>
                      {visitor.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Dashboard;