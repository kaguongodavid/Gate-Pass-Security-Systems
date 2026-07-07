import React from 'react';
import { Users, UserCheck, Car, Clock } from 'lucide-react';

const stats = [
  { label: 'Visitors Today', value: '24', icon: Users, color: 'bg-blue-500' },
  { label: 'Staff Present', value: '18', icon: UserCheck, color: 'bg-green-500' },
  { label: 'Vehicles Inside', value: '9', icon: Car, color: 'bg-yellow-500' },
  { label: 'Pending Checkouts', value: '5', icon: Clock, color: 'bg-red-500' },
];

const recentVisitors = [
  { name: 'John Kamau', id: '12345678', visiting: 'Room 204', time: '09:15 AM', status: 'Inside' },
  { name: 'Mary Wanjiku', id: '87654321', visiting: 'Manager Office', time: '10:30 AM', status: 'Inside' },
  { name: 'Peter Odhiambo', id: '11223344', visiting: 'Conference Room', time: '08:00 AM', status: 'Checked Out' },
];

function Dashboard() {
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
                <td className="py-3 text-gray-600">{visitor.id}</td>
                <td className="py-3 text-gray-600">{visitor.visiting}</td>
                <td className="py-3 text-gray-600">{visitor.time}</td>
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
      </div>
    </div>
  );
}

export default Dashboard;