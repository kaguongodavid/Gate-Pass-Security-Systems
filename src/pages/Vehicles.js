import React, { useState, useEffect } from 'react';
import { Car, Search } from 'lucide-react';
import { getAllVehicles, logVehicle, logVehicleExit } from '../utils/api';

function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({
    registration: '', type: '', driver: '', company: '', parkingLocation: ''
  });

  useEffect(() => {
    getAllVehicles().then(setVehicles);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newVehicle = await logVehicle({
        registration: form.registration,
        type: form.type,
        driver: form.driver,
        company: form.company,
        parkingLocation: form.parkingLocation
      });
      setVehicles([newVehicle, ...vehicles]);
      setForm({ registration: '', type: '', driver: '', company: '', parkingLocation: '' });
      setShowForm(false);
    } catch (err) {
      alert('Error logging vehicle');
    }
  };

  const handleExit = async (id) => {
    await logVehicleExit(id);
    getAllVehicles().then(setVehicles);
  };

  const filtered = vehicles.filter(v =>
    v.registration.toLowerCase().includes(search.toLowerCase()) ||
    v.driver.toLowerCase().includes(search.toLowerCase()) ||
    (v.company && v.company.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Vehicles</h2>
          <p className="text-gray-500">Track vehicle entry and parking</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700"
        >
          <Car size={18} />
          Log Vehicle
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Log New Vehicle</h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Registration Number *</label>
              <input
                type="text"
                required
                value={form.registration}
                onChange={e => setForm({ ...form, registration: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                placeholder="KAA 123A"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Type *</label>
              <select
                required
                value={form.type}
                onChange={e => setForm({ ...form, type: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              >
                <option value="">Select Type</option>
                <option value="Saloon">Saloon</option>
                <option value="SUV">SUV</option>
                <option value="Truck">Truck</option>
                <option value="Van">Van</option>
                <option value="Motorcycle">Motorcycle</option>
                <option value="Bus">Bus</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Driver Name *</label>
              <input
                type="text"
                required
                value={form.driver}
                onChange={e => setForm({ ...form, driver: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                placeholder="John Kamau"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Company (optional)</label>
              <input
                type="text"
                value={form.company}
                onChange={e => setForm({ ...form, company: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                placeholder="ABC Ltd"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Parking Location *</label>
              <input
                type="text"
                required
                value={form.parkingLocation}
                onChange={e => setForm({ ...form, parkingLocation: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                placeholder="Slot A1"
              />
            </div>
            <div className="md:col-span-2 flex gap-3">
              <button type="submit" className="bg-yellow-600 text-white px-6 py-2 rounded-lg hover:bg-yellow-700">
                Log Vehicle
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
            placeholder="Search by registration, driver or company..."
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
              <th className="pb-3">Registration</th>
              <th className="pb-3">Type</th>
              <th className="pb-3">Driver</th>
              <th className="pb-3">Company</th>
              <th className="pb-3">Parking</th>
              <th className="pb-3">Time In</th>
              <th className="pb-3">Time Out</th>
              <th className="pb-3">Status</th>
              <th className="pb-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((v) => (
              <tr key={v.id} className="border-b last:border-0">
                <td className="py-3 text-blue-600 font-medium">{v.registration}</td>
                <td className="py-3 text-gray-600">{v.type}</td>
                <td className="py-3 font-medium text-gray-800">{v.driver}</td>
                <td className="py-3 text-gray-600">{v.company || '-'}</td>
                <td className="py-3 text-gray-600">{v.parking_location}</td>
                <td className="py-3 text-gray-600">{new Date(v.time_in).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                <td className="py-3 text-gray-600">{v.time_out ? new Date(v.time_out).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '-'}</td>
                <td className="py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    v.status === 'Parked'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {v.status}
                  </span>
                </td>
                <td className="py-3">
                  {v.status === 'Parked' && (
                    <button
                      onClick={() => handleExit(v.id)}
                      className="text-red-600 text-sm hover:underline"
                    >
                      Log Exit
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p className="text-center text-gray-400 py-8">No vehicles found</p>
        )}
      </div>
    </div>
  );
}

export default Vehicles;