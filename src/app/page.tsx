'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [printerIp, setPrinterIp] = useState('192.168.10.1');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error' | 'idle' | 'loading'; text: string }>({
    type: 'idle',
    text: '',
  });

  // Load saved printer IP from localStorage
  useEffect(() => {
    const savedIp = localStorage.getItem('memobird_printer_ip');
    if (savedIp) setPrinterIp(savedIp);
  }, []);

  const handleLocalPrint = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: 'loading', text: 'Connecting to printer...' });

    // Save to localStorage
    localStorage.setItem('memobird_printer_ip', printerIp);

    try {
      const response = await fetch('/api/print-local', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, printerIp }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ type: 'success', text: 'Receipt printed successfully!' });
        setMessage(''); // Clear message after success
      } else {
        setStatus({ type: 'error', text: data.error || 'Failed to print' });
      }
    } catch (error) {
      setStatus({ type: 'error', text: 'An unexpected error occurred. Ensure you are connected to the printer\'s Wi-Fi.' });
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 py-12 px-4 sm:px-6 lg:px-8 font-sans text-white">
      <div className="max-w-md mx-auto bg-zinc-900 rounded-2xl shadow-2xl overflow-hidden md:max-w-2xl p-8 border border-zinc-800">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 bg-blue-600/10 rounded-2xl mb-4 border border-blue-500/20">
            <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold tracking-tight mb-2 bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">Memobird Direct Print</h1>
          <p className="text-zinc-500 text-sm">Local Mode Printing (No API Key Required)</p>
        </div>

        <div className="space-y-6">
          <div className="p-4 bg-zinc-800/50 rounded-xl border border-zinc-700">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">1. Network Setup</h3>
            <div className="space-y-4">
              <div className="flex flex-col gap-2">
                <label htmlFor="printerIp" className="text-xs text-zinc-500 font-medium ml-1">Printer IP Address</label>
                <input
                  type="text"
                  id="printerIp"
                  value={printerIp}
                  onChange={(e) => setPrinterIp(e.target.value)}
                  className="w-full px-4 py-2 bg-zinc-950 border border-zinc-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none text-sm font-mono"
                  placeholder="192.168.10.1"
                />
              </div>
              <div className="flex items-start gap-3 p-3 bg-blue-500/5 rounded-lg border border-blue-500/10">
                <div className="text-blue-500 mt-0.5">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  Connect to your printer's Wi-Fi network (<strong>MEMOBIRD_XXXX</strong>). 
                  Switch the physical toggle to <strong>Local Mode</strong> (Blue LED).
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleLocalPrint} className="space-y-4">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">2. Print Receipt</h3>
            <div className="space-y-2">
              <label htmlFor="message" className="text-xs text-zinc-500 font-medium ml-1">Content</label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={6}
                className="w-full px-4 py-3 bg-zinc-950 border border-zinc-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none text-sm placeholder:text-zinc-700"
                placeholder="Type anything to print..."
              ></textarea>
            </div>
            
            <button
              type="submit"
              disabled={status.type === 'loading'}
              className={`w-full py-4 px-6 rounded-xl text-sm font-bold transition-all transform active:scale-[0.98] shadow-lg
                ${status.type === 'loading' 
                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
                  : 'bg-white text-black hover:bg-zinc-200 shadow-white/5'}
              `}
            >
              {status.type === 'loading' ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4 text-zinc-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Printing...
                </span>
              ) : 'Send to Printer'}
            </button>
          </form>

          {status.text && (
            <div className={`p-4 rounded-xl border animate-in fade-in slide-in-from-top-2 duration-300 ${
              status.type === 'success' ? 'bg-emerald-500/5 text-emerald-400 border-emerald-500/20' : 
              status.type === 'error' ? 'bg-rose-500/5 text-rose-400 border-rose-500/20' : 
              'bg-blue-500/5 text-blue-400 border-blue-500/10'
            }`}>
              <div className="flex gap-3">
                <div className="mt-0.5">
                  {status.type === 'success' ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0116 0z" /></svg>
                  )}
                </div>
                <p className="text-xs font-medium">{status.text}</p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-800">
          <h2 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-4 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
            Printer Calibration
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="text-[10px] text-zinc-500 space-y-2">
              <p className="text-zinc-400 font-semibold">1. Hardware Check</p>
              <p>Move the physical switch on the bottom to <strong>Local Mode</strong> (opposite of the cloud icon).</p>
            </div>
            <div className="text-[10px] text-zinc-500 space-y-2">
              <p className="text-zinc-400 font-semibold">2. Connection</p>
              <p>The front LED must be <strong>Blue</strong>. Join Wi-Fi <strong>MEMOBIRD_XXXX</strong> password <strong>1234567890</strong>.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
