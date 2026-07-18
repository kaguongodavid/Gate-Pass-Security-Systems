import React, { useState, useEffect } from 'react';
import { UserPlus, Search } from 'lucide-react';
import { getAllStaff, checkOutStaff, checkInStaff } from '../utils/api';

function Staff() {
  const [staff, setStaff] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ employeeId: '', name: '', department: '' });

  useEffect(() => {
    getAllStaff().then(setStaff);
  }, []);

  const handleCheckIn = async (e) => {
    e.preventDefault();
    try {
      const newStaff = await checkInStaff({
        employeeId: form.employeeId,
        name: form.name,
        department: form.department
      });
      setStaff([newStaff, ...staff]);
      setForm({ employeeId: '', name: '', department: '' });
      setShowForm(false);
    } catch (err) {
      alert('Error checking in staff');
    }
  };

  const handleCheckOut = async (id) => {
    await checkOutStaff(id);
    getAllStaff().then(setStaff);
  };

  const filtered = staff.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.employee_id.toLowerCase().includes(search.toLowerCase()) ||
    s.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Staff</h2>
          <p className="text-gray-500">Track staff entry and exit</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
        >
          <UserPlus size={18} />
          Check In Staff
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Staff Check In</h3>
          <form onSubmit={handleCheckIn} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Employee ID *</label>
              <input
                type="text"
                required
                value={form.employeeId}
                onChange={e => setForm({ ...form, employeeId: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="EMP-001"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="James Mwangi"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Department *</label>
              <select
                required
                value={form.department}
                onChange={e => setForm({ ...form, department: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">Select Department</option>
                <option value="Security">Security</option>
                <option value="Housekeeping">Housekeeping</option>
                <option value="Front Desk">Front Desk</option>
                <option value="Kitchen">Kitchen</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Management">Management</option>
              </select>
            </div>
            <div className="md:col-span-3 flex gap-3">
              <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700">
                Check In
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
        <div className="flex items-center gap-2">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, ID or department..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full focus:outline-none text-gray-700"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <table className="w-full">
          <thead>
            <tr className="text-left text-sm text-gray-500 border-b">
              <th className="pb-3">Employee ID</th>
              <th className="pb-3">Name</th>
              <th className="pb-3">Department</th>
              <th className="pb-3">Entry Time</th>
              <th className="pb-3">Exit Time</th>
              <th className="pb-3">Status</th>
              <th className="pb-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.id} className="border-b last:border-0">
                <td className="py-3 text-blue-600 font-medium">{s.employee_id}</td>
                <td className="py-3 font-medium text-gray-800">{s.name}</td>
                <td className="py-3 text-gray-600">{s.department}</td>
                <td className="py-3 text-gray-600">{new Date(s.entry_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                <td className="py-3 text-gray-600">{s.exit_time ? new Date(s.exit_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-'}</td>
                <td className="py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    s.status === 'Present'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {s.status}
                  </span>
                </td>
                <td className="py-3">
                  {s.status === 'Present' && (
                    <button
                      onClick={() => handleCheckOut(s.id)}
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
        {filtered.length === 0 && (
          <p className="text-center text-gray-400 py-8">No staff records found</p>
        )}
      </div>
    </div>
  );
}

export default Staff;