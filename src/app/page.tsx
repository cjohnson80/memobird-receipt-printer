'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [ak, setAk] = useState('');
  const [deviceId, setDeviceId] = useState('');
  const [userId, setUserId] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error' | 'idle' | 'loading'; text: string }>({
    type: 'idle',
    text: '',
  });

  // Load saved credentials from localStorage
  useEffect(() => {
    const savedAk = localStorage.getItem('memobird_ak');
    const savedDeviceId = localStorage.getItem('memobird_device_id');
    const savedUserId = localStorage.getItem('memobird_user_id');
    if (savedAk) setAk(savedAk);
    if (savedDeviceId) setDeviceId(savedDeviceId);
    if (savedUserId) setUserId(savedUserId);
  }, []);

  const handlePrint = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: 'loading', text: 'Sending print job...' });

    // Save to localStorage
    localStorage.setItem('memobird_ak', ak);
    localStorage.setItem('memobird_device_id', deviceId);
    localStorage.setItem('memobird_user_id', userId);

    try {
      const response = await fetch('/api/print', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ak, deviceId, userId, message }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ type: 'success', text: 'Print job sent successfully!' });
        setMessage(''); // Clear message after success
      } else {
        setStatus({ type: 'error', text: data.error || 'Failed to print' });
      }
    } catch (error) {
      setStatus({ type: 'error', text: 'An unexpected error occurred' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl p-8 border border-gray-100">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Memobird Receipt Printer</h1>
          <p className="text-gray-600">Print messages to your Memobird thermal printer</p>
        </div>

        <form onSubmit={handlePrint} className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label htmlFor="ak" className="block text-sm font-medium text-gray-700">Access Key (AK)</label>
              <input
                type="password"
                id="ak"
                value={ak}
                onChange={(e) => setAk(e.target.value)}
                required
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-black"
                placeholder="From open.memobird.cn"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="deviceId" className="block text-sm font-medium text-gray-700">Device ID</label>
                <input
                  type="text"
                  id="deviceId"
                  value={deviceId}
                  onChange={(e) => setDeviceId(e.target.value)}
                  required
                  className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-black"
                  placeholder="e.g. fb93bfff..."
                />
              </div>
              <div>
                <label htmlFor="userId" className="block text-sm font-medium text-gray-700">User ID</label>
                <input
                  type="text"
                  id="userId"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  required
                  className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-black"
                  placeholder="Numerical ID"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={5}
                className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-black"
                placeholder="Type your receipt content here..."
              ></textarea>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={status.type === 'loading'}
              className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white transition-colors
                ${status.type === 'loading' ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'}
              `}
            >
              {status.type === 'loading' ? 'Printing...' : 'Print Receipt'}
            </button>
          </div>
        </form>

        {status.text && (
          <div className={`mt-6 p-4 rounded-md ${
            status.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 
            status.type === 'error' ? 'bg-red-50 text-red-800 border border-red-200' : 
            'bg-blue-50 text-blue-800 border border-blue-200'
          }`}>
            <p className="text-sm font-medium">{status.text}</p>
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Instructions</h2>
          <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
            <li>Double-click the Memobird button to get your **Device ID**.</li>
            <li>Register at [open.memobird.cn](http://open.memobird.cn) for an **Access Key**.</li>
            <li>Bind your user to the device to get your **User ID**.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
