import React, { useState, useRef } from 'react';
import { CheckCircle, Printer, Camera } from 'lucide-react';
import { registerVisitor } from '../utils/api';

const countryCodes = [
  { code: '+254', country: '🇰🇪 Kenya' },
  { code: '+256', country: '🇺🇬 Uganda' },
  { code: '+255', country: '🇹🇿 Tanzania' },
  { code: '+250', country: '🇷🇼 Rwanda' },
  { code: '+251', country: '🇪🇹 Ethiopia' },
  { code: '+249', country: '🇸🇩 Sudan' },
  { code: '+1', country: '🇺🇸 USA' },
  { code: '+44', country: '🇬🇧 UK' },
  { code: '+971', country: '🇦🇪 UAE' },
  { code: '+91', country: '🇮🇳 India' },
];

function GateCheckIn() {
  const [gatePass, setGatePass] = useState(null);
  const [errors, setErrors] = useState({});
  const [countryCode, setCountryCode] = useState('+254');
  const [form, setForm] = useState({
    name: '',
    nationalId: '',
    phone: '',
    visiting: '',
    reason: '',
    otherReason: '',
    vehicle: ''
  });
  const [scannerOn, setScannerOn] = useState(false);
  const [scannedId, setScannedId] = useState(null);
  const scanVideoRef = useRef(null);
  const scanCanvasRef = useRef(null);
  const scanStreamRef = useRef(null);

  const startScanner = async () => {
  setScannerOn(true);
  setTimeout(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (scanVideoRef.current) {
        scanVideoRef.current.srcObject = stream;
        scanStreamRef.current = stream;
      }
    } catch (err) {
      alert('Camera error: ' + err.name + ' - ' + err.message);
      setScannerOn(false);
    }
  }, 100);
};

  const stopScanner = () => {
    if (scanStreamRef.current) {
      scanStreamRef.current.getTracks().forEach(track => track.stop());
      setScannerOn(false);
    }
  };

  const captureIdScan = () => {
    const canvas = scanCanvasRef.current;
    const video = scanVideoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    const imageData = canvas.toDataURL('image/jpeg');
    setScannedId(imageData);
    stopScanner();
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Full name is required';
    if (!form.nationalId.trim()) {
    newErrors.nationalId = 'ID number is required';
      } 
      else if (form.nationalId.length !== 8) {
     newErrors.nationalId = 'National ID must be exactly 8 digits';
   }
   else if (!/^\d+$/.test(form.nationalId)) {
   newErrors.nationalId = 'National ID must contain numbers only';
   }
    const fullPhone = countryCode + form.phone;
    if (!form.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (fullPhone.length !== 13) {
      newErrors.phone = `Phone must be exactly 13 digits including country code (currently ${fullPhone.length})`;
    }
    if (!form.visiting.trim()) newErrors.visiting = 'Please enter who you are visiting';
    if (!form.reason) newErrors.reason = 'Please select a reason for visit';
    if (form.reason === 'Other' && !form.otherReason.trim()) newErrors.otherReason = 'Please describe your reason';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const data = await registerVisitor({
        name: form.name,
        nationalId: form.nationalId,
        phone: countryCode + form.phone,
        visiting: form.visiting,
        reason: form.reason === 'Other' ? form.otherReason : form.reason,
        vehicle: form.vehicle,
        scannedIdImage: scannedId
      });

      setGatePass({
        ...data,
        gatePassNumber: data.gate_pass_number,
        timeIn: new Date(data.time_in).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        date: new Date(data.time_in).toLocaleDateString()
      });
    } catch (err) {
      alert('Error saving visitor. Please try again.');
    }
};
    

  const handleReset = () => {
    setGatePass(null);
    setErrors({});
    setCountryCode('+254');
    setScannedId(null);
    setForm({ name: '', nationalId: '', phone: '', visiting: '', reason: '', otherReason: '', vehicle: '' });
  };

  if (gatePass) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-sm p-8 w-full max-w-lg">
          <div className="text-center mb-6">
            <CheckCircle size={48} className="text-green-500 mx-auto mb-3" />
            <h2 className="text-2xl font-bold text-gray-800">Gate Pass Issued!</h2>
            <p className="text-gray-500">Please show this pass to the security guard</p>
          </div>
          <div className="border-2 border-blue-600 rounded-2xl p-6 mb-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Gate Pass Number</p>
                <p className="text-2xl font-bold text-blue-600">{gatePass.gatePassNumber}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">{gatePass.date}</p>
                <p className="text-sm font-medium text-gray-700">{gatePass.timeIn}</p>
              </div>
            </div>
            <h3 className="text-xl font-bold text-gray-800">{gatePass.name}</h3>
            <p className="text-gray-600">ID: {gatePass.national_id || gatePass.nationalId}</p>
            <p className="text-gray-600">📞 {gatePass.phone}</p>
            <div className="border-t border-gray-200 mt-4 pt-4 grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-gray-500">Visiting</p>
                <p className="font-medium text-gray-800">{gatePass.visiting}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Reason</p>
                <p className="font-medium text-gray-800">{gatePass.reason}</p>
              </div>
              {gatePass.vehicle && (
                <div>
                  <p className="text-xs text-gray-500">Vehicle</p>
                  <p className="font-medium text-gray-800">{gatePass.vehicle}</p>
                </div>
              )}
              <div>
                <p className="text-xs text-gray-500">Time In</p>
                <p className="font-medium text-gray-800">{gatePass.timeIn}</p>
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => window.print()}
              className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700"
            >
              <Printer size={20} />
              Print Gate Pass
            </button>
            <button
              onClick={handleReset}
              className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl hover:bg-gray-300"
            >
              New Visitor
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Welcome to Gatepass</h1>
          <p className="text-gray-500 mt-2">Please fill in your details to receive a gate pass</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="Enter your full name"
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            {/* National ID */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">National ID / Passport Number *</label>
              <input
                type="text"
                value={form.nationalId}
                onChange={e => {
                 const val = e.target.value.replace(/\D/g, '');
                 if (val.length <= 8) setForm({ ...form, nationalId: val });
                  }}
                   maxLength={8}
                className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg ${errors.nationalId ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="Enter 8-digit ID number"
              />
              {errors.nationalId && <p className="text-red-500 text-sm mt-1">{errors.nationalId}</p>}

              {/* ID Scanner */}
              <div className="mt-2">
                {!scannerOn && !scannedId && (
                  <button
                    type="button"
                    onClick={startScanner}
                    className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 border border-blue-300 px-3 py-2 rounded-lg"
                  >
                    <Camera size={16} />
                    Scan ID / Passport
                  </button>
                )}
                {scannerOn && (
                  <div className="mt-2">
                    <div className="bg-gray-100 rounded-xl overflow-hidden relative" style={{ height: '200px' }}>
                      <video ref={scanVideoRef} autoPlay className="w-full h-full object-cover" />
                      <div className="absolute inset-0 border-4 border-blue-400 rounded-xl pointer-events-none" />
                      <p className="absolute bottom-2 left-0 right-0 text-center text-white text-sm bg-black bg-opacity-50 py-1">
                        Position your ID inside the frame
                      </p>
                    </div>
                    <canvas ref={scanCanvasRef} style={{ display: 'none' }} />
                    <div className="flex gap-2 mt-2">
                      <button
                        type="button"
                        onClick={captureIdScan}
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
                      >
                        <Camera size={16} />
                        Capture
                      </button>
                      <button
                        type="button"
                        onClick={stopScanner}
                        className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-300"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
                {scannedId && (
                  <div className="mt-2 flex items-center gap-2">
                    <img src={scannedId} alt="Scanned ID" className="h-16 rounded-lg border border-gray-200" />
                    <button
                      type="button"
                      onClick={() => setScannedId(null)}
                      className="text-sm text-red-500 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Phone Number */}
<div>
  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
  <div className="flex gap-2">
    <select
      value={countryCode}
      onChange={e => setCountryCode(e.target.value)}
      className="border border-gray-300 rounded-xl px-2 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white w-32 flex-shrink-0"
    >
      {countryCodes.map(c => (
        <option key={c.code} value={c.code}>{c.country} {c.code}</option>
      ))}
    </select>
    <input
      type="tel"
      value={form.phone}
      onChange={e => {
        const val = e.target.value.replace(/\D/g, '');
        setForm({ ...form, phone: val });
      }}
      className={`min-w-0 flex-1 border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
      placeholder="712345678"
      maxLength={10}
    />
  </div>
  <p className="text-xs text-gray-400 mt-1">Full number: {countryCode + form.phone} ({(countryCode + form.phone).length}/13 digits)</p>
  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
</div>
              

            {/* Who are you visiting */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Who are you visiting? *</label>
              <input
                type="text"
                value={form.visiting}
                onChange={e => setForm({ ...form, visiting: e.target.value })}
                className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg ${errors.visiting ? 'border-red-500' : 'border-gray-300'}`}
                placeholder="e.g. Room 204, Manager Office"
              />
              {errors.visiting && <p className="text-red-500 text-sm mt-1">{errors.visiting}</p>}
            </div>

            {/* Reason for Visit */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Reason for Visit *</label>
              <select
                value={form.reason}
                onChange={e => setForm({ ...form, reason: e.target.value })}
                className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg bg-white ${errors.reason ? 'border-red-500' : 'border-gray-300'}`}
              >
                <option value="">Select reason</option>
                <option value="Business Meeting">Business Meeting</option>
                <option value="Personal Visit">Personal Visit</option>
                <option value="Delivery">Delivery</option>
                <option value="Job Interview">Job Interview</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Other">Other</option>
              </select>
              {errors.reason && <p className="text-red-500 text-sm mt-1">{errors.reason}</p>}
            </div>

            {/* Other Reason */}
            {form.reason === 'Other' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Please describe your reason *</label>
                <input
                  type="text"
                  value={form.otherReason}
                  onChange={e => setForm({ ...form, otherReason: e.target.value })}
                  className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg ${errors.otherReason ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Describe your reason for visiting"
                />
                {errors.otherReason && <p className="text-red-500 text-sm mt-1">{errors.otherReason}</p>}
              </div>
            )}

            {/* Vehicle */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Registration (optional)</label>
              <input
                type="text"
                value={form.vehicle}
                onChange={e => setForm({ ...form, vehicle: e.target.value })}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                placeholder="e.g. KAA 123A"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-4 rounded-xl text-lg font-semibold hover:bg-blue-700 mt-4"
            >
              Get Gate Pass
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default GateCheckIn;
