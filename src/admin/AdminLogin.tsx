import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/auth/check')
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated) {
          navigate('/admin/dashboard');
        } else {
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error('Auth check failed:', err);
        setLoading(false);
      });
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      
      if (!res.ok) {
        let errorMessage = `Server returned ${res.status}`;
        try {
          const data = await res.json();
          errorMessage = data.message || errorMessage;
        } catch (e) {
          // Response wasn't JSON
        }
        console.error('Login failed with status:', res.status, errorMessage);
        setError(errorMessage);
        return;
      }

      const data = await res.json();
      if (data.success) {
        navigate('/admin/dashboard');
      } else {
        setError(data.message || 'Incorrect password');
      }
    } catch (err: any) {
      console.error('Network error during login:', err);
      // Determine if it's a TypeError (typical for network failure / cors / connection refused)
      if (err instanceof TypeError || err.message.includes('fetch')) {
        setError('Cannot reach the server. Make sure you are running this with `vercel dev`, not `npm run dev`.');
      } else {
        setError('Network error or server unavailable');
      }
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg-dark)] text-white">Loading...</div>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg-dark)] font-sans px-6">
      <div className="glass-panel p-8 md:p-12 rounded-[32px] w-full max-w-md border-t-white/10 border-l-white/10 border-b-black/50 border-r-black/50 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-brand-purple)]/20 rounded-full blur-[40px] pointer-events-none" />
        <h2 className="text-3xl font-display font-bold text-white mb-8 tracking-tight text-center relative z-10">
          Admin <span className="text-[var(--color-brand-purple-light)]">Login</span>
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10">
          {error && <div className="text-red-400 text-sm text-center bg-red-900/20 py-2 rounded-lg border border-red-500/20">{error}</div>}
          
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-400 ml-2 tracking-wide">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-[var(--color-brand-purple-light)] focus:bg-white/10 transition-all duration-300 shadow-inner"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-white text-black font-semibold mt-2 hover:bg-gray-100 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
