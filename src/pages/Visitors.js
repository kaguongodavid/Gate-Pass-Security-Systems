import React, { useState } from 'react';
import { UserPlus, Search } from 'lucide-react';

const initialVisitors = [
  { id: 1, name: 'John Kamau', nationalId: '12345678', phone: '+254712345678', visiting: 'Room 204', reason: 'Business Meeting', timeIn: '09:15 AM', timeOut: '', status: 'Inside', gatePass: 'GP-001' },
  { id: 2, name: 'Mary Wanjiku', nationalId: '87654321', phone: '+254798765432', visiting: 'Manager Office', reason: 'Job Interview', timeIn: '10:30 AM', timeOut: '', status: 'Inside', gatePass: 'GP-002' },
];

function Visitors() {
  const [visitors, setVisitors] = useState(initialVisitors);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({
    name: '', nationalId: '', phone: '', visiting: '', reason: '', vehicle: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newVisitor = {
      id: visitors.length + 1,
      ...form,
      timeIn: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      timeOut: '',
      status: 'Inside',
      gatePass: `GP-00${visitors.length + 1}`
    };
    setVisitors([newVisitor, ...visitors]);
    setForm({ name: '', nationalId: '', phone: '', visiting: '', reason: '', vehicle: '' });
    setShowForm(false);
  };

  const handleCheckout = (id) => {
    setVisitors(visitors.map(v =>
      v.id === id
        ? { ...v, status: 'Checked Out', timeOut: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
        : v
    ));
  };

  const filtered = visitors.filter(v =>
    v.name.toLowerCase().includes(search.toLowerCase()) ||
    v.nationalId.includes(search)
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Visitors</h2>
          <p className="text-gray-500">Register and manage visitor access</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          <UserPlus size={18} />
          Register Visitor
        </button>
      </div>

      {/* Registration Form */}
      {showForm && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">New Visitor Registration</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="John Kamau"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">National ID / Passport *</label>
              <input
                type="text"
                required
                value={form.nationalId}
                onChange={e => setForm({ ...form, nationalId: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="12345678"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
              <input
                type="text"
                required
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="+254712345678"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Person / Office Visiting *</label>
              <input
                type="text"
                required
                value={form.visiting}
                onChange={e => setForm({ ...form, visiting: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Room 204 / Manager Office"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Reason for Visit *</label>
              <input
                type="text"
                required
                value={form.reason}
                onChange={e => setForm({ ...form, reason: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Business Meeting"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Registration (optional)</label>
              <input
                type="text"
                value={form.vehicle}
                onChange={e => setForm({ ...form, vehicle: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="KAA 123A"
              />
            </div>
            <div className="md:col-span-2 flex gap-3">
              <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                Register & Issue Gate Pass
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
        <div className="flex items-center gap-2">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or ID..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full focus:outline-none text-gray-700"
          />
        </div>
      </div>

      {/* Visitors Table */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <table className="w-full">
          <thead>
            <tr className="text-left text-sm text-gray-500 border-b">
              <th className="pb-3">Name</th>
              <th className="pb-3">ID Number</th>
              <th className="pb-3">Visiting</th>
              <th className="pb-3">Gate Pass</th>
              <th className="pb-3">Time In</th>
              <th className="pb-3">Time Out</th>
              <th className="pb-3">Status</th>
              <th className="pb-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((visitor) => (
              <tr key={visitor.id} className="border-b last:border-0">
                <td className="py-3 font-medium text-gray-800">{visitor.name}</td>
                <td className="py-3 text-gray-600">{visitor.nationalId}</td>
                <td className="py-3 text-gray-600">{visitor.visiting}</td>
                <td className="py-3 text-blue-600 font-medium">{visitor.gatePass}</td>
                <td className="py-3 text-gray-600">{visitor.timeIn}</td>
                <td className="py-3 text-gray-600">{visitor.timeOut || '-'}</td>
                <td className="py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    visitor.status === 'Inside'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {visitor.status}
                  </span>
                </td>
                <td className="py-3">
                  {visitor.status === 'Inside' && (
                    <button
                      onClick={() => handleCheckout(visitor.id)}
                      className="text-red-600 text-sm hover:underline"
                    >
                      Check Out
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Visitors;