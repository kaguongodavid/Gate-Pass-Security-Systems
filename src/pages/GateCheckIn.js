import React, { useState, useRef, useCallback } from 'react';
import { Camera, CheckCircle, Printer } from 'lucide-react';

function GateCheckIn() {
  const [step, setStep] = useState(1);
  const [photo, setPhoto] = useState(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [gatePass, setGatePass] = useState(null);
  const [form, setForm] = useState({
    name: '',
    nationalId: '',
    phone: '',
    visiting: '',
    reason: '',
    vehicle: ''
  });

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
      streamRef.current = stream;
      setCameraOn(true);
    } catch (err) {
      alert('Camera not available. Please allow camera access.');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      setCameraOn(false);
    }
  };

  const capturePhoto = useCallback(() => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    const imageData = canvas.toDataURL('image/jpeg');
    setPhoto(imageData);
    stopCamera();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const pass = {
      ...form,
      photo,
      gatePassNumber: `GP-${Date.now()}`,
      timeIn: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      date: new Date().toLocaleDateString()
    };
    setGatePass(pass);
    setStep(3);
  };

  const handleReset = () => {
    setStep(1);
    setPhoto(null);
    setGatePass(null);
    setForm({ name: '', nationalId: '', phone: '', visiting: '', reason: '', vehicle: '' });
    setCameraOn(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
<div className="mb-8">
  <div className="flex justify-end mb-4">
    <a 
      href="/admin/dashboard" 
      className="text-sm text-gray-400 hover:text-gray-600 border border-gray-300 px-3 py-1 rounded-lg"
    >
      Admin →
    </a>
  </div>
  <div className="text-center">
    <h1 className="text-3xl font-bold text-gray-800">Welcome to Gatepass</h1>
    <p className="text-gray-500 mt-2">Please fill in your details to receive a gate pass</p>
  </div>
</div>

        {/* Steps Indicator */}
        <div className="flex items-center justify-center mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                step >= s ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                {s}
              </div>
              {s < 3 && <div className={`w-16 h-1 ${step > s ? 'bg-blue-600' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-16 mb-8 text-sm text-gray-500">
          <span className={step >= 1 ? 'text-blue-600 font-medium' : ''}>Your Details</span>
          <span className={step >= 2 ? 'text-blue-600 font-medium' : ''}>Photo</span>
          <span className={step >= 3 ? 'text-blue-600 font-medium' : ''}>Gate Pass</span>
        </div>

        {/* Step 1 - Form */}
        {step === 1 && (
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Your Information</h2>
            <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                  placeholder="Enter your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">National ID / Passport Number *</label>
                <input
                  type="text"
                  required
                  value={form.nationalId}
                  onChange={e => setForm({ ...form, nationalId: e.target.value })}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                  placeholder="Enter your ID or passport number"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                  placeholder="+254712345678"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Who are you visiting? *</label>
                <input
                  type="text"
                  required
                  value={form.visiting}
                  onChange={e => setForm({ ...form, visiting: e.target.value })}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                  placeholder="e.g. Room 204, Manager Office"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Reason for Visit *</label>
                <select
                  required
                  value={form.reason}
                  onChange={e => setForm({ ...form, reason: e.target.value })}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                >
                  <option value="">Select reason</option>
                  <option value="Business Meeting">Business Meeting</option>
                  <option value="Personal Visit">Personal Visit</option>
                  <option value="Delivery">Delivery</option>
                  <option value="Job Interview">Job Interview</option>
                  <option value="Maintenance">Maintenance</option>
                  <option value="Other">Other</option>
                </select>
              </div>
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
                Next — Take Photo
              </button>
            </form>
          </div>
        )}

        {/* Step 2 - Photo */}
        {step === 2 && (
          <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Take Your Photo</h2>
            <p className="text-gray-500 mb-6">Your photo will appear on your gate pass</p>

            <div className="relative mb-6">
              {!photo ? (
                <div className="bg-gray-100 rounded-xl overflow-hidden" style={{ height: '300px' }}>
                  <video
                    ref={videoRef}
                    autoPlay
                    className="w-full h-full object-cover"
                    style={{ display: cameraOn ? 'block' : 'none' }}
                  />
                  {!cameraOn && (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center">
                        <Camera size={48} className="text-gray-400 mx-auto mb-3" />
                        <p className="text-gray-500">Camera preview will appear here</p>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <img src={photo} alt="Captured" className="w-full rounded-xl" style={{ maxHeight: '300px', objectFit: 'cover' }} />
              )}
              <canvas ref={canvasRef} style={{ display: 'none' }} />
            </div>

            <div className="flex gap-3 justify-center">
              {!cameraOn && !photo && (
                <button onClick={startCamera} className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700">
                  <Camera size={20} />
                  Open Camera
                </button>
              )}
              {cameraOn && !photo && (
                <button onClick={capturePhoto} className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700">
                  <Camera size={20} />
                  Capture Photo
                </button>
              )}
              {photo && (
                <>
                  <button onClick={() => { setPhoto(null); startCamera(); }} className="bg-gray-200 text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-300">
                    Retake
                  </button>
                  <button onClick={handleSubmit} className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700">
                    Submit & Get Gate Pass
                  </button>
                </>
              )}
            </div>

            <button onClick={() => setStep(1)} className="mt-4 text-gray-500 hover:underline text-sm">
              ← Back to form
            </button>
          </div>
        )}

        {/* Step 3 - Gate Pass */}
        {step === 3 && gatePass && (
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <div className="text-center mb-6">
              <CheckCircle size={48} className="text-green-500 mx-auto mb-3" />
              <h2 className="text-2xl font-bold text-gray-800">Gate Pass Issued!</h2>
              <p className="text-gray-500">Please show this pass to the security guard</p>
            </div>

            <div className="border-2 border-blue-600 rounded-2xl p-6 mb-6">
              <div className="flex items-start gap-4">
                {gatePass.photo && (
                  <img src={gatePass.photo} alt="Visitor" className="w-24 h-24 rounded-xl object-cover border-2 border-gray-200" />
                )}
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Gate Pass</p>
                      <p className="text-2xl font-bold text-blue-600">{gatePass.gatePassNumber}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500">{gatePass.date}</p>
                      <p className="text-sm font-medium text-gray-700">{gatePass.timeIn}</p>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{gatePass.name}</h3>
                  <p className="text-gray-600">ID: {gatePass.nationalId}</p>
                  <p className="text-gray-600">📞 {gatePass.phone}</p>
                </div>
              </div>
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
        )}
      </div>
    </div>
  );
}

export default GateCheckIn;